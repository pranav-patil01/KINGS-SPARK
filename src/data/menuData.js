export const CATEGORIES = [
  { id: 'beverages',    name: 'Beverages',      emoji: '🥤' },
  { id: 'soups',        name: 'Soups',          emoji: '🍲' },
  { id: 'starters',     name: 'Starters',       emoji: '🥘' },
  { id: 'lite_starters',name: 'Lite Starters',  emoji: '🍟' },
  { id: 'main_course',  name: 'Main Course',    emoji: '🍛' },
  { id: 'kofta',        name: 'Kofta Special',  emoji: '🥙' },
  { id: 'dal',          name: 'Dal',            emoji: '🫘' },
  { id: 'sweet',        name: 'Sweet Special',  emoji: '🍮' },
  { id: 'basmati',      name: 'Basmati & Rice', emoji: '🍚' },
  { id: 'noodles',      name: 'Rice & Noodles', emoji: '🍜' },
  { id: 'bread',        name: 'Roti & Bread',   emoji: '🫓' },
]

export const BAR_CATEGORIES = [
  { id: 'beer',      name: 'Beer',        emoji: '🍺' },
  { id: 'whisky',    name: 'Whisky',      emoji: '🥃' },
  { id: 'vodka',     name: 'Vodka',       emoji: '🍸' },
  { id: 'rum',       name: 'Rum',         emoji: '🥃' },
  { id: 'cocktails', name: 'Cocktails',   emoji: '🍹' },
  { id: 'mocktails', name: 'Mocktails',   emoji: '🧃' },
  { id: 'bar_snacks',name: 'Bar Snacks',  emoji: '🍿' },
]

// Standard sizes for spirits
export const SPIRIT_SIZES = [
  { ml: 30,   label: '30ml',         multiplier: 1 },
  { ml: 60,   label: '60ml',         multiplier: 2 },
  { ml: 90,   label: '90ml',         multiplier: 3 },
  { ml: 'bottle', label: 'Full Bottle', multiplier: 10 },
]

export const BEER_SIZES = [
  { ml: 330,  label: '330ml Can',    multiplier: 1 },
  { ml: 650,  label: '650ml Bottle', multiplier: 1.8 },
]

export const IMAGES = {
  beverages: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80',
  soups:     'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80',
  paneer:    'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&q=80',
  fried:     'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&q=80',
  curry:     'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80',
  dal:       'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80',
  biryani:   'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80',
  rice:      'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=500&q=80',
  noodles:   'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=500&q=80',
  bread:     'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80',
  palak:     'https://images.unsplash.com/photo-1656686461797-39a76c9d5a08?w=500&q=80',
  chips:     'https://images.unsplash.com/photo-1630851840633-f96999247032?w=500&q=80',
  kofta:     'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80',
  sweet:     'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80',
  lassi:     'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=500&q=80',
  beer:      'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&q=80',
  whisky:    'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=500&q=80',
  vodka:     'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=500&q=80',
  cocktail:  'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&q=80',
  mocktail:  'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=500&q=80',
  snacks:    'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500&q=80',
}

let _id = 1
const mk = () => `item-${_id++}`

export const initialMenuData = [
  // BEVERAGES
  { id: mk(), category:'beverages', name:'Mineral Water',     price:20,  image:IMAGES.beverages, description:'Chilled packaged mineral water',                     available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Tea',               price:25,  image:IMAGES.beverages, description:'Freshly brewed chai with milk, ginger and cardamom', available:true, popular:true,  isBar:false },
  { id: mk(), category:'beverages', name:'Milk Glass',        price:70,  image:IMAGES.beverages, description:'Full-cream warm or cold milk',                       available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Ness Coffee',       price:45,  image:IMAGES.beverages, description:'Instant coffee with hot milk and sugar',             available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Cold Drink 300ml',  price:25,  image:IMAGES.beverages, description:'Chilled 300ml soft drink',                           available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Cold Drink 500ml',  price:50,  image:IMAGES.beverages, description:'Chilled 500ml soft drink',                           available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Fresh Lime Soda',   price:60,  image:IMAGES.beverages, description:'Fresh lime with chilled soda and mint',              available:true, popular:true,  isBar:false },
  { id: mk(), category:'beverages', name:'Fresh Lime Water',  price:45,  image:IMAGES.beverages, description:'Fresh lime with chilled water and sugar',            available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Butter Milk',       price:30,  image:IMAGES.lassi,     description:'Cool spiced chaas with cumin and ginger',            available:true, popular:false, isBar:false },
  { id: mk(), category:'beverages', name:'Lassi',             price:65,  image:IMAGES.lassi,     description:'Thick creamy blended yogurt drink',                  available:true, popular:true,  isBar:false },
  { id: mk(), category:'beverages', name:'Lassi Special',     price:85,  image:IMAGES.lassi,     description:'Premium thick lassi with fresh fruits',              available:true, popular:false, isBar:false },

  // SOUPS
  { id: mk(), category:'soups', name:'Veg Manchow Soup',    price:110, image:IMAGES.soups, description:'Classic Indo-Chinese soup with crispy noodles', available:true, popular:true,  isBar:false },
  { id: mk(), category:'soups', name:'Veg Hot & Sour Soup', price:110, image:IMAGES.soups, description:'Tangy and spicy soup with vegetables',           available:true, popular:false, isBar:false },

  // STARTERS
  { id: mk(), category:'starters', name:'Gobi Manchurian',       price:150, image:IMAGES.fried,  description:'Crispy cauliflower in Manchurian sauce',              available:true, popular:true,  isBar:false },
  { id: mk(), category:'starters', name:'Crispy Chilly Potato',  price:170, image:IMAGES.chips,  description:'Golden potato strips with chilli and soy glaze',     available:true, popular:true,  isBar:false },
  { id: mk(), category:'starters', name:'Cheese Garlic Ball',    price:190, image:IMAGES.sweet,  description:'Crispy cheese balls stuffed with garlic and herbs',  available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Paneer Chilly / Dry',   price:200, image:IMAGES.paneer, description:'Crispy paneer tossed with green chillies',            available:true, popular:true,  isBar:false },
  { id: mk(), category:'starters', name:'Paneer Manchurian',     price:210, image:IMAGES.paneer, description:'Crispy paneer dumplings in Manchurian sauce',         available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Veg Hot Garlic',        price:180, image:IMAGES.fried,  description:'Mixed vegetables in fiery hot garlic sauce',          available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Paneer Schezwan',       price:240, image:IMAGES.paneer, description:'Crispy paneer in fiery Schezwan sauce',               available:true, popular:true,  isBar:false },
  { id: mk(), category:'starters', name:'Paneer 65',             price:230, image:IMAGES.paneer, description:'South-Indian crispy fried paneer with curry leaves',  available:true, popular:true,  isBar:false },
  { id: mk(), category:'starters', name:'Mushroom Chilly',       price:210, image:IMAGES.fried,  description:'Crispy mushrooms tossed with chillies',               available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Corn Crispy',           price:190, image:IMAGES.chips,  description:'Sweet corn in spiced batter, deep-fried golden',      available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Veg Harabhara Kabab',   price:180, image:IMAGES.fried,  description:'Soft spinach, peas and paneer patties',               available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Paneer Pakoda',         price:180, image:IMAGES.paneer, description:'Paneer slices in spiced gram flour batter',           available:true, popular:false, isBar:false },
  { id: mk(), category:'starters', name:'Chana Chat',            price:140, image:IMAGES.fried,  description:'Chickpea chaat with chutneys and sev',                available:true, popular:false, isBar:false },

  // LITE STARTERS
  { id: mk(), category:'lite_starters', name:'Finger Chips / Masala', price:130, image:IMAGES.chips, description:'Crispy golden potato finger chips', available:true, popular:true,  isBar:false },
  { id: mk(), category:'lite_starters', name:'Mix Veg Pakoda',        price:140, image:IMAGES.fried, description:'Assorted vegetable fritters',        available:true, popular:false, isBar:false },

  // MAIN COURSE
  { id: mk(), category:'main_course', name:'Akshay Special',       price:390, image:IMAGES.curry,  description:"Chef's signature grand vegetarian platter",        available:true, popular:true,  isBar:false },
  { id: mk(), category:'main_course', name:'Mix Veg',              price:145, image:IMAGES.curry,  description:'Seasonal vegetables in fragrant tomato gravy',     available:true, popular:false, isBar:false },
  { id: mk(), category:'main_course', name:'Veg Handi',            price:175, image:IMAGES.curry,  description:'Slow-cooked vegetables in a handi with cream',     available:true, popular:false, isBar:false },
  { id: mk(), category:'main_course', name:'Paneer Masala',        price:190, image:IMAGES.paneer, description:'Paneer in rich tomato-onion masala gravy',          available:true, popular:true,  isBar:false },
  { id: mk(), category:'main_course', name:'Paneer Tikka Masala',  price:200, image:IMAGES.paneer, description:'Tandoor-grilled paneer in creamy tikka masala',     available:true, popular:true,  isBar:false },
  { id: mk(), category:'main_course', name:'Palak Paneer',         price:190, image:IMAGES.palak,  description:'Fresh spinach purée with soft paneer',             available:true, popular:true,  isBar:false },
  { id: mk(), category:'main_course', name:'Paneer Butter M/S',    price:205, image:IMAGES.paneer, description:'Velvety tomato-cashew gravy with paneer',           available:true, popular:true,  isBar:false },
  { id: mk(), category:'main_course', name:'Mutter Paneer',        price:190, image:IMAGES.paneer, description:'Classic green peas and paneer in smooth gravy',     available:true, popular:false, isBar:false },
  { id: mk(), category:'main_course', name:'Dal Makhani',          price:180, image:IMAGES.dal,    description:'Slow-cooked black lentils with butter and cream',   available:true, popular:true,  isBar:false },
  { id: mk(), category:'main_course', name:'Aloo Gobi',            price:140, image:IMAGES.curry,  description:'Potato and cauliflower dry curry',                  available:true, popular:false, isBar:false },
  { id: mk(), category:'main_course', name:'Methi Mutter Malai',   price:220, image:IMAGES.palak,  description:'Fenugreek with peas in rich cream gravy',           available:true, popular:false, isBar:false },

  // KOFTA
  { id: mk(), category:'kofta', name:'Veg Kofta',    price:180, image:IMAGES.kofta,  description:'Soft vegetable dumplings in tomato-cream gravy', available:true, popular:true,  isBar:false },
  { id: mk(), category:'kofta', name:'Paneer Kofta', price:220, image:IMAGES.paneer, description:'Soft paneer dumplings in rich creamy gravy',      available:true, popular:false, isBar:false },
  { id: mk(), category:'kofta', name:'Malai Kofta',  price:270, image:IMAGES.kofta,  description:'Paneer and potato dumplings in creamy gravy',    available:true, popular:true,  isBar:false },

  // DAL
  { id: mk(), category:'dal', name:'Dal Fry',       price:130, image:IMAGES.dal, description:'Yellow lentils tempered with cumin and garlic',    available:true, popular:true,  isBar:false },
  { id: mk(), category:'dal', name:'Dal Tadka',     price:140, image:IMAGES.dal, description:'Dal with robust tempering of ghee and spices',      available:true, popular:false, isBar:false },
  { id: mk(), category:'dal', name:'Butter Dal Fry',price:155, image:IMAGES.dal, description:'Dal fry enriched with extra butter',               available:true, popular:false, isBar:false },
  { id: mk(), category:'dal', name:'Dal Makhani',   price:180, image:IMAGES.dal, description:'Slow-cooked black lentils with butter and cream',   available:true, popular:true,  isBar:false },

  // SWEET
  { id: mk(), category:'sweet', name:'Paneer Makmali', price:300, image:IMAGES.paneer, description:'Velvety paneer in luxurious cream gravy', available:true, popular:true,  isBar:false },
  { id: mk(), category:'sweet', name:'Malai Kofta',    price:270, image:IMAGES.kofta,  description:'Soft kofta in creamy, mildly sweet gravy',available:true, popular:false, isBar:false },
  { id: mk(), category:'sweet', name:'Kaju Kari',      price:210, image:IMAGES.sweet,  description:'Whole cashews in rich fragrant curry',     available:true, popular:false, isBar:false },

  // BASMATI
  { id: mk(), category:'basmati', name:'Jeera Rice',    price:120, image:IMAGES.rice,    description:'Fluffy basmati tempered with cumin and ghee',          available:true, popular:false, isBar:false },
  { id: mk(), category:'basmati', name:'Steam Rice',    price:110, image:IMAGES.rice,    description:'Plain steamed long-grain basmati rice',                available:true, popular:false, isBar:false },
  { id: mk(), category:'basmati', name:'Veg Biryani',   price:170, image:IMAGES.biryani, description:'Aromatic basmati layered with spiced vegetables',       available:true, popular:true,  isBar:false },
  { id: mk(), category:'basmati', name:'Paneer Biryani',price:210, image:IMAGES.biryani, description:'Aromatic basmati with spiced paneer and saffron',       available:true, popular:true,  isBar:false },
  { id: mk(), category:'basmati', name:'Dal Khichdi',   price:140, image:IMAGES.dal,     description:'Comforting one-pot rice and lentils',                   available:true, popular:false, isBar:false },

  // NOODLES
  { id: mk(), category:'noodles', name:'Veg Fried Rice',    price:140, image:IMAGES.rice,    description:'Wok-tossed rice with vegetables',           available:true, popular:true,  isBar:false },
  { id: mk(), category:'noodles', name:'Veg Schezwan Rice', price:160, image:IMAGES.rice,    description:'Fiery wok-fried rice with Schezwan sauce',   available:true, popular:false, isBar:false },
  { id: mk(), category:'noodles', name:'Veg Hakka Noodles', price:135, image:IMAGES.noodles, description:'Stir-fried noodles with julienned vegetables',available:true, popular:true,  isBar:false },
  { id: mk(), category:'noodles', name:'Schezwan Noodle',   price:150, image:IMAGES.noodles, description:'Spicy noodles with Schezwan sauce',           available:true, popular:false, isBar:false },

  // BREAD
  { id: mk(), category:'bread', name:'Tandoori Roti',        price:17,  image:IMAGES.bread, description:'Whole wheat flatbread from the tandoor',         available:true, popular:false, isBar:false },
  { id: mk(), category:'bread', name:'Tandoori Butter Roti', price:22,  image:IMAGES.bread, description:'Tandoori roti brushed with butter',             available:true, popular:false, isBar:false },
  { id: mk(), category:'bread', name:'Plain Nan',            price:45,  image:IMAGES.bread, description:'Classic soft leavened flatbread',                available:true, popular:false, isBar:false },
  { id: mk(), category:'bread', name:'Butter Nan',           price:50,  image:IMAGES.bread, description:'Soft naan brushed with butter',                  available:true, popular:true,  isBar:false },
  { id: mk(), category:'bread', name:'Garlic Nan',           price:65,  image:IMAGES.bread, description:'Naan topped with minced garlic and coriander',   available:true, popular:true,  isBar:false },
  { id: mk(), category:'bread', name:'Cheese Nan',           price:80,  image:IMAGES.bread, description:'Naan generously stuffed with melted cheese',     available:true, popular:false, isBar:false },
  { id: mk(), category:'bread', name:'Paneer Paratha',       price:100, image:IMAGES.bread, description:'Paratha stuffed with spiced fresh paneer',        available:true, popular:true,  isBar:false },
  { id: mk(), category:'bread', name:'Aloo Paratha',         price:80,  image:IMAGES.bread, description:'Classic paratha with spiced potato filling',      available:true, popular:false, isBar:false },
]

// Bar items – each has sizes array
export const initialBarData = [
  // BEER
  { id: mk(), category:'beer', name:'Kingfisher Premium', basePrice:120, image:IMAGES.beer,     description:'India\'s most popular lager, ice cold', available:true, popular:true,  isBar:true, sizeType:'beer',
    sizes:[{ ml:330, label:'330ml Can', price:120 }, { ml:650, label:'650ml Bottle', price:220 }] },
  { id: mk(), category:'beer', name:'Kingfisher Ultra',   basePrice:140, image:IMAGES.beer,     description:'Super premium strong beer',             available:true, popular:false, isBar:true, sizeType:'beer',
    sizes:[{ ml:330, label:'330ml Can', price:140 }, { ml:650, label:'650ml Bottle', price:260 }] },
  { id: mk(), category:'beer', name:'Tuborg',             basePrice:130, image:IMAGES.beer,     description:'Danish premium lager',                  available:true, popular:true,  isBar:true, sizeType:'beer',
    sizes:[{ ml:330, label:'330ml Can', price:130 }, { ml:650, label:'650ml Bottle', price:240 }] },
  { id: mk(), category:'beer', name:'Heineken',           basePrice:160, image:IMAGES.beer,     description:'International premium lager',           available:true, popular:false, isBar:true, sizeType:'beer',
    sizes:[{ ml:330, label:'330ml Can', price:160 }, { ml:650, label:'650ml Bottle', price:290 }] },
  { id: mk(), category:'beer', name:'Bira 91 White',      basePrice:150, image:IMAGES.beer,     description:'Craft wheat beer, light and refreshing', available:true, popular:false, isBar:true, sizeType:'beer',
    sizes:[{ ml:330, label:'330ml Can', price:150 }, { ml:650, label:'650ml Bottle', price:270 }] },

  // WHISKY
  { id: mk(), category:'whisky', name:'Royal Stag',       basePrice:80,  image:IMAGES.whisky, description:'Grain whisky with imported Scotch malts',  available:true, popular:true,  isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:80 }, { ml:60, label:'60ml', price:160 }, { ml:90, label:'90ml', price:240 }, { ml:'bottle', label:'Full Bottle', price:850 }] },
  { id: mk(), category:'whisky', name:'Officer\'s Choice',basePrice:70,  image:IMAGES.whisky, description:'Classic Indian whisky, smooth finish',     available:true, popular:true,  isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:70 }, { ml:60, label:'60ml', price:140 }, { ml:90, label:'90ml', price:210 }, { ml:'bottle', label:'Full Bottle', price:750 }] },
  { id: mk(), category:'whisky', name:'Black Dog Black Reserve', basePrice:150, image:IMAGES.whisky, description:'Blended Scotch whisky, aged 12 years', available:true, popular:false, isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:150 }, { ml:60, label:'60ml', price:300 }, { ml:90, label:'90ml', price:450 }, { ml:'bottle', label:'Full Bottle', price:1600 }] },
  { id: mk(), category:'whisky', name:'Jack Daniel\'s',   basePrice:200, image:IMAGES.whisky, description:'Tennessee whiskey, smooth and distinctive', available:true, popular:false, isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:200 }, { ml:60, label:'60ml', price:400 }, { ml:90, label:'90ml', price:600 }, { ml:'bottle', label:'Full Bottle', price:2200 }] },

  // VODKA
  { id: mk(), category:'vodka', name:'Smirnoff',          basePrice:90,  image:IMAGES.vodka, description:'Classic triple-distilled vodka',           available:true, popular:true,  isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:90 }, { ml:60, label:'60ml', price:180 }, { ml:90, label:'90ml', price:270 }, { ml:'bottle', label:'Full Bottle', price:950 }] },
  { id: mk(), category:'vodka', name:'Absolut',           basePrice:130, image:IMAGES.vodka, description:'Swedish premium vodka, smooth and pure',    available:true, popular:false, isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:130 }, { ml:60, label:'60ml', price:260 }, { ml:90, label:'90ml', price:390 }, { ml:'bottle', label:'Full Bottle', price:1400 }] },

  // RUM
  { id: mk(), category:'rum', name:'Old Monk',            basePrice:70,  image:IMAGES.whisky, description:'Iconic dark rum with vanilla and caramel notes', available:true, popular:true, isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:70 }, { ml:60, label:'60ml', price:140 }, { ml:90, label:'90ml', price:210 }, { ml:'bottle', label:'Full Bottle', price:700 }] },
  { id: mk(), category:'rum', name:'McDowell\'s No.1',    basePrice:65,  image:IMAGES.whisky, description:'India\'s most popular rum, smooth and light', available:true, popular:false, isBar:true, sizeType:'spirits',
    sizes:[{ ml:30, label:'30ml', price:65 }, { ml:60, label:'60ml', price:130 }, { ml:90, label:'90ml', price:195 }, { ml:'bottle', label:'Full Bottle', price:650 }] },

  // COCKTAILS
  { id: mk(), category:'cocktails', name:'Whisky Sour',     price:220, image:IMAGES.cocktail, description:'Whisky, fresh lemon, sugar, egg white foam', available:true, popular:true,  isBar:true, sizeType:'fixed' },
  { id: mk(), category:'cocktails', name:'Screwdriver',     price:190, image:IMAGES.cocktail, description:'Vodka with fresh orange juice',               available:true, popular:false, isBar:true, sizeType:'fixed' },
  { id: mk(), category:'cocktails', name:'Rum & Coke',      price:180, image:IMAGES.cocktail, description:'Old Monk rum with chilled cola',               available:true, popular:true,  isBar:true, sizeType:'fixed' },
  { id: mk(), category:'cocktails', name:'Long Island Iced Tea', price:320, image:IMAGES.cocktail, description:'Classic LIIT with 5 spirits',            available:true, popular:false, isBar:true, sizeType:'fixed' },

  // MOCKTAILS
  { id: mk(), category:'mocktails', name:'Virgin Mojito',   price:150, image:IMAGES.mocktail, description:'Mint, lime, soda, sugar syrup',               available:true, popular:true,  isBar:true, sizeType:'fixed' },
  { id: mk(), category:'mocktails', name:'Blue Lagoon',     price:160, image:IMAGES.mocktail, description:'Blue curacao syrup, lemon, soda',              available:true, popular:false, isBar:true, sizeType:'fixed' },
  { id: mk(), category:'mocktails', name:'Shirley Temple',  price:140, image:IMAGES.mocktail, description:'Ginger ale, grenadine, orange juice',          available:true, popular:false, isBar:true, sizeType:'fixed' },

  // BAR SNACKS
  { id: mk(), category:'bar_snacks', name:'Masala Peanuts',  price:80,  image:IMAGES.snacks, description:'Roasted peanuts with spices',                  available:true, popular:false, isBar:true, sizeType:'fixed' },
  { id: mk(), category:'bar_snacks', name:'Papad Platter',   price:90,  image:IMAGES.snacks, description:'Assorted papads with chutneys',                available:true, popular:false, isBar:true, sizeType:'fixed' },
  { id: mk(), category:'bar_snacks', name:'Crispy Chicken Strips', price:220, image:IMAGES.snacks, description:'Juicy chicken strips, golden fried',     available:true, popular:true,  isBar:true, sizeType:'fixed' },
  { id: mk(), category:'bar_snacks', name:'Peri Peri Fries', price:160, image:IMAGES.snacks, description:'Golden fries tossed in peri peri seasoning',   available:true, popular:true,  isBar:true, sizeType:'fixed' },
]
