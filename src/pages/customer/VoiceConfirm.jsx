import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import toast from 'react-hot-toast'
import styles from './VoiceConfirm.module.css'

// Convert number to Marathi words for natural speech
function numToMarathi(n) {
  const ones = ['', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ', 'नऊ',
    'दहा', 'अकरा', 'बारा', 'तेरा', 'चौदा', 'पंधरा', 'सोळा', 'सतरा', 'अठरा', 'एकोणीस',
    'वीस', 'एकवीस', 'बावीस', 'तेवीस', 'चोवीस', 'पंचवीस', 'सव्वीस', 'सत्तावीस', 'अठ्ठावीस', 'एकोणतीस',
    'तीस', 'एकतीस', 'बत्तीस', 'तेहतीस', 'चौतीस', 'पस्तीस', 'छत्तीस', 'सदतीस', 'अडतीस', 'एकोणचाळीस',
    'चाळीस', 'एक्केचाळीस', 'बेचाळीस', 'त्रेचाळीस', 'चव्वेचाळीस', 'पंचेचाळीस', 'सेहेचाळीस', 'सत्तेचाळीस', 'अठ्ठेचाळीस', 'एकोणपन्नास',
    'पन्नास', 'एकावन्न', 'बावन्न', 'त्रेपन्न', 'चोपन्न', 'पंचावन्न', 'छप्पन्न', 'सत्तावन्न', 'अठ्ठावन्न', 'एकोणसाठ',
    'साठ', 'एकसष्ट', 'बासष्ट', 'त्रेसष्ट', 'चौसष्ट', 'पासष्ट', 'सहासष्ट', 'सदुसष्ट', 'अडुसष्ट', 'एकोणसत्तर',
    'सत्तर', 'एकाहत्तर', 'बाहत्तर', 'त्र्याहत्तर', 'चौर्‍याहत्तर', 'पंच्याहत्तर', 'शहात्तर', 'सत्त्याहत्तर', 'अठ्ठ्याहत्तर', 'एकोणऐंशी',
    'ऐंशी', 'एक्क्याऐंशी', 'ब्याऐंशी', 'त्र्याऐंशी', 'चौऱ्याऐंशी', 'पंच्याऐंशी', 'शहाऐंशी', 'सत्त्याऐंशी', 'अठ्ठ्याऐंशी', 'एकोणनव्वद',
    'नव्वद', 'एक्क्याण्णव', 'ब्याण्णव', 'त्र्याण्णव', 'चौऱ्याण्णव', 'पंच्याण्णव', 'शहाण्णव', 'सत्त्याण्णव', 'अठ्ठ्याण्णव', 'नव्याण्णव']
  if (n <= 99) return ones[n] || String(n)
  if (n < 200) return 'एकशे ' + (n - 100 > 0 ? ones[n - 100] : '')
  if (n < 1000) {
    const h = Math.floor(n / 100)
    const r = n % 100
    return ones[h] + 'शे' + (r > 0 ? ' ' + ones[r] : '')
  }
  return String(n)
}

function buildSpeech(cart, total, lang) {
  if (lang === 'mr') {
    const itemParts = cart.map(i => {
      const sizeLabel = i.selectedSize ? ` ${i.selectedSize.label}` : ''
      const qtyWord = numToMarathi(i.qty)
      const priceWord = numToMarathi(i.effectivePrice)
      return `${qtyWord} ${i.name}${sizeLabel}, ${priceWord} रुपये`
    })
    const joined = itemParts.length === 1
      ? itemParts[0]
      : itemParts.slice(0, -1).join(', ') + ', आणि ' + itemParts[itemParts.length - 1]
    const totalWord = numToMarathi(total)
    return `तुम्ही ऑर्डर केले आहे: ${joined}. एकूण बिल ${totalWord} रुपये आहे. मी ही ऑर्डर द्यावी का?`
  }

  if (lang === 'hi') {
    const itemParts = cart.map(i => {
      const sizeLabel = i.selectedSize ? ` ${i.selectedSize.label}` : ''
      return `${i.qty} ${i.name}${sizeLabel}, ${i.effectivePrice} रुपये का`
    })
    const joined = itemParts.length === 1
      ? itemParts[0]
      : itemParts.slice(0, -1).join(', ') + ', और ' + itemParts[itemParts.length - 1]
    return `आपने ऑर्डर किया: ${joined}. कुल बिल ${total} रुपये है. क्या मैं यह ऑर्डर दे दूं?`
  }

  // English
  const itemParts = cart.map(i => {
    const sizeLabel = i.selectedSize ? ` ${i.selectedSize.label}` : ''
    return `${i.qty} ${i.name}${sizeLabel} of rupees ${i.effectivePrice}`
  })
  const joined = itemParts.length === 1
    ? itemParts[0]
    : itemParts.slice(0, -1).join(', ') + ', and ' + itemParts[itemParts.length - 1]
  return `You ordered: ${joined}. Total bill is rupees ${total}. Shall I place this order?`
}

export default function VoiceConfirm() {
  const { tableId } = useParams()
  const navigate = useNavigate()
  const { state, t, placeOrder } = useApp()
  const [speaking, setSpeaking] = useState(false)
  const [loading, setLoading] = useState(false)
  const utterRef = useRef(null)

  const cart  = state.cart
  const gst   = Math.round(cart.reduce((s,i) => s + i.effectivePrice * i.qty, 0) * 0.05)
  const total = cart.reduce((s,i) => s + i.effectivePrice * i.qty, 0) + gst

  const speechText = buildSpeech(cart, total, state.lang)

  const speak = () => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()

    const u = new SpeechSynthesisUtterance(speechText)
    u.rate = 0.85
    u.pitch = 1.0
    u.volume = 1.0

    // Smart language/voice selection
    const voices = window.speechSynthesis.getVoices()

    if (state.lang === 'mr') {
      // Try Marathi first, fall back to Hindi (both are Devanagari and sound natural)
      const mrVoice = voices.find(v => v.lang === 'mr-IN' || v.lang === 'mr')
      const hiVoice = voices.find(v => v.lang === 'hi-IN' || v.lang === 'hi')
      if (mrVoice) { u.lang = 'mr-IN'; u.voice = mrVoice }
      else if (hiVoice) { u.lang = 'hi-IN'; u.voice = hiVoice }
      else { u.lang = 'hi-IN' }
    } else if (state.lang === 'hi') {
      const hiVoice = voices.find(v => v.lang === 'hi-IN' || v.lang === 'hi')
      if (hiVoice) { u.lang = 'hi-IN'; u.voice = hiVoice }
      else { u.lang = 'hi-IN' }
    } else {
      const enVoice = voices.find(v => v.lang === 'en-IN') || voices.find(v => v.lang.startsWith('en'))
      if (enVoice) { u.lang = enVoice.lang; u.voice = enVoice }
      else { u.lang = 'en-IN' }
    }

    u.onstart = () => setSpeaking(true)
    u.onend   = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    utterRef.current = u
    window.speechSynthesis.speak(u)
  }

  useEffect(() => {
    // Voices may not be ready immediately — wait for them then speak
    const trySpeak = () => {
      const voices = window.speechSynthesis.getVoices()
      if (voices.length > 0) {
        setTimeout(speak, 400)
      } else {
        // Chrome loads voices async
        window.speechSynthesis.onvoiceschanged = () => {
          setTimeout(speak, 300)
          window.speechSynthesis.onvoiceschanged = null
        }
        // Fallback after 1.5s regardless
        setTimeout(speak, 1500)
      }
    }
    trySpeak()
    return () => {
      window.speechSynthesis.cancel()
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [])

  const handleConfirm = async () => {
    window.speechSynthesis.cancel()
    if (!cart.length) { toast.error('Cart is empty'); return }
    const table = state.tables.find(tb => tb.id === parseInt(tableId))
    if (!table) { toast.error('Table not found'); return }
    setLoading(true)
    try {
      const orderId = placeOrder(parseInt(tableId), table.number)
      toast.success(t('orderPlacedSuccess'))
      navigate(`/menu/order/${orderId}/${tableId}`)
    } catch(e) {
      toast.error('Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    navigate(`/menu/table/${tableId}`)
    return null
  }

  const subtotal = cart.reduce((s,i) => s + i.effectivePrice * i.qty, 0)

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={() => { window.speechSynthesis.cancel(); navigate(`/menu/cart/${tableId}`) }}>←</button>
        <div className={styles.title}>
          <h1>{t('voiceTitle')}</h1>
        </div>
        <div style={{ width: 38 }} />
      </header>

      <div className={styles.content}>
        {/* Voice bubble */}
        <div className={styles.voiceSection}>
          <button
            className={`${styles.voiceOrb} ${speaking ? styles.voiceOrbActive : ''}`}
            onClick={speak}
            title="Tap to replay"
          >
            <span className={styles.voiceIcon}>{speaking ? '🔊' : '🔈'}</span>
            {speaking && <div className={styles.voiceRing1} />}
            {speaking && <div className={styles.voiceRing2} />}
          </button>
          <p className={styles.voiceStatus}>
            {speaking ? t('voiceReading') : t('voiceReady')}
          </p>
          <p className={styles.voiceHint}>Tap the orb to replay</p>
        </div>

        {/* Speech text */}
        <div className={styles.speechCard}>
          <div className={styles.speechQuote}>"</div>
          <p className={styles.speechText}>{speechText}</p>
        </div>

        {/* Order summary */}
        <div className={styles.summaryCard}>
          <h3 className={styles.summaryTitle}>Order Summary</h3>
          {cart.map((item, idx) => (
            <div key={`${item.cartKey||item.id}-${idx}`} className={styles.summaryRow}>
              <span className={styles.summaryQty}>×{item.qty}</span>
              <span className={styles.summaryName}>
                {item.name}
                {item.selectedSize && <span className={styles.summarySize}> · {item.selectedSize.label}</span>}
              </span>
              <span className={styles.summaryAmt}>₹{item.effectivePrice * item.qty}</span>
            </div>
          ))}
          <div className={styles.summaryDivider} />
          <div className={styles.summaryRow}>
            <span></span>
            <span className={styles.summaryLabel}>Subtotal</span>
            <span className={styles.summaryAmt}>₹{subtotal}</span>
          </div>
          <div className={styles.summaryRow}>
            <span></span>
            <span className={styles.summaryLabel}>GST 5%</span>
            <span className={styles.summaryAmt}>₹{gst}</span>
          </div>
          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span></span>
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            className={styles.editBtn}
            onClick={() => { window.speechSynthesis.cancel(); navigate(`/menu/cart/${tableId}`) }}
          >{t('editOrder')}</button>
          <button
            className={styles.confirmBtn}
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? '⏳ Placing…' : t('confirmOrder')}
          </button>
        </div>
      </div>
    </div>
  )
}
