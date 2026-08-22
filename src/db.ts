export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Studs' | 'Hoops' | 'Drops' | 'Chandeliers' | 'Climbers';
  material: 'Gold Plated' | 'Silver Plated' | 'Rose Gold Plated' | 'Oxidized Silver';
  gemstone: 'None' | 'American Diamond' | 'Faux Pearl' | 'Cubic Zirconia' | 'Crystal' | 'Glass';
  image: string;
  description: string;
  stock: number;
  isFeatured?: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: { product: Product; quantity: number }[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  date: string;
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    "id": "1",
    "name": "Celeste Faux Pearl Glimmer Climbers",
    "price": 24312,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial rose gold plated. Combines classic elegance with contemporary flair.",
    "stock": 26,
    "isFeatured": true
  },
  {
    "id": "2",
    "name": "Crystal Faux Pearl Echo Studs",
    "price": 100963,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated faux pearl details set in polished artificial silver plated. Guaranteed to turn heads and spark conversations.",
    "stock": 18,
    "isFeatured": true
  },
  {
    "id": "3",
    "name": "Gilded Faux Pearl Whispers Studs",
    "price": 102973,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 29,
    "isFeatured": true
  },
  {
    "id": "4",
    "name": "Midnight American Diamond Frost Studs",
    "price": 61012,
    "category": "Studs",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated american diamond details set in polished artificial oxidized silver. Delivers unparalleled sophistication and charm.",
    "stock": 8,
    "isFeatured": true
  },
  {
    "id": "5",
    "name": "Imperial Glass Charm Hoops",
    "price": 187882,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated glass details set in polished artificial oxidized silver. An opulent statement piece for the modern woman.",
    "stock": 14,
    "isFeatured": true
  },
  {
    "id": "6",
    "name": "Aurora Tears Studs",
    "price": 90708,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated metal details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 23,
    "isFeatured": true
  },
  {
    "id": "7",
    "name": "Majestic Glass Blossom Climbers",
    "price": 19016,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated glass details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "8",
    "name": "Enchanted Cubic Zirconia Dew Studs",
    "price": 146096,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated cubic zirconia details set in polished artificial rose gold plated. Effortlessly elevates your everyday style.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "9",
    "name": "Majestic American Diamond Aura Studs",
    "price": 115281,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated american diamond details set in polished artificial silver plated. Perfect for evening galas and special occasions.",
    "stock": 13,
    "isFeatured": false
  },
  {
    "id": "10",
    "name": "Stellar Crystal Crescent Drops",
    "price": 92999,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated crystal details set in polished artificial rose gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "11",
    "name": "Opulent Cubic Zirconia Halo Drops",
    "price": 114993,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated cubic zirconia details set in polished artificial gold plated. An opulent statement piece for the modern woman.",
    "stock": 8,
    "isFeatured": false
  },
  {
    "id": "12",
    "name": "Imperial Cubic Zirconia Blossom Chandeliers",
    "price": 179964,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated cubic zirconia details set in polished artificial gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 6,
    "isFeatured": false
  },
  {
    "id": "13",
    "name": "Crimson Faux Pearl Petals Climbers",
    "price": 141291,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated faux pearl details set in polished artificial rose gold plated. Designed to catch the light from every angle.",
    "stock": 15,
    "isFeatured": false
  },
  {
    "id": "14",
    "name": "Opulent Cubic Zirconia Rhythm Hoops",
    "price": 157428,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated cubic zirconia details set in polished artificial silver plated. Combines classic elegance with contemporary flair.",
    "stock": 27,
    "isFeatured": false
  },
  {
    "id": "15",
    "name": "Radiant Faux Pearl Wave Drops",
    "price": 82429,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial rose gold plated. A true testament to meticulous artistry.",
    "stock": 6,
    "isFeatured": false
  },
  {
    "id": "16",
    "name": "Vintage Cubic Zirconia Breeze Hoops",
    "price": 71848,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated cubic zirconia details set in polished artificial gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "17",
    "name": "Vintage Faux Pearl Cascade Climbers",
    "price": 93408,
    "category": "Climbers",
    "material": "Oxidized Silver",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated faux pearl details set in polished artificial oxidized silver. A true testament to meticulous artistry.",
    "stock": 13,
    "isFeatured": false
  },
  {
    "id": "18",
    "name": "Enchanted American Diamond Trinity Studs",
    "price": 120205,
    "category": "Studs",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated american diamond details set in polished artificial oxidized silver. Delivers unparalleled sophistication and charm.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "19",
    "name": "Imperial Crystal Glimmer Hoops",
    "price": 105406,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated crystal details set in polished artificial oxidized silver. Perfect for evening galas and special occasions.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "20",
    "name": "Crimson Crystal Glimmer Drops",
    "price": 177270,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated crystal details set in polished artificial oxidized silver. Guaranteed to turn heads and spark conversations.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "21",
    "name": "Crimson Faux Pearl Rhythm Climbers",
    "price": 60607,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated faux pearl details set in polished artificial silver plated. A true testament to meticulous artistry.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "22",
    "name": "Vintage Tears Climbers",
    "price": 49776,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated metal details set in polished artificial silver plated. Effortlessly elevates your everyday style.",
    "stock": 11,
    "isFeatured": false
  },
  {
    "id": "23",
    "name": "Divine Faux Pearl Aura Hoops",
    "price": 66159,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated faux pearl details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 6,
    "isFeatured": false
  },
  {
    "id": "24",
    "name": "Glacial Crystal Aura Chandeliers",
    "price": 147183,
    "category": "Chandeliers",
    "material": "Oxidized Silver",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated crystal details set in polished artificial oxidized silver. Offers the look of high jewelry without the weight.",
    "stock": 8,
    "isFeatured": false
  },
  {
    "id": "25",
    "name": "Celeste Cubic Zirconia Orbit Drops",
    "price": 166724,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated cubic zirconia details set in polished artificial rose gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 5,
    "isFeatured": false
  },
  {
    "id": "26",
    "name": "Gilded Faux Pearl Rhythm Drops",
    "price": 174512,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 19,
    "isFeatured": false
  },
  {
    "id": "27",
    "name": "Azure Glass Breeze Chandeliers",
    "price": 28037,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated glass details set in polished artificial silver plated. Perfect for evening galas and special occasions.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "28",
    "name": "Velvet Faux Pearl Echo Hoops",
    "price": 101038,
    "category": "Hoops",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial rose gold plated. A true testament to meticulous artistry.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "29",
    "name": "Imperial Petals Climbers",
    "price": 183662,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated metal details set in polished artificial silver plated. Guaranteed to turn heads and spark conversations.",
    "stock": 13,
    "isFeatured": false
  },
  {
    "id": "30",
    "name": "Ethereal Whispers Studs",
    "price": 50012,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated metal details set in polished artificial rose gold plated. An opulent statement piece for the modern woman.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "31",
    "name": "Azure Wave Chandeliers",
    "price": 182496,
    "category": "Chandeliers",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated metal details set in polished artificial rose gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 5,
    "isFeatured": false
  },
  {
    "id": "32",
    "name": "Imperial Glass Wanderer Studs",
    "price": 154742,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated glass details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "33",
    "name": "Opulent Cubic Zirconia Wave Hoops",
    "price": 114031,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated cubic zirconia details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "34",
    "name": "Velvet Glass Petals Chandeliers",
    "price": 60696,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated glass details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "35",
    "name": "Imperial American Diamond Flame Studs",
    "price": 142964,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated american diamond details set in polished artificial silver plated. Effortlessly elevates your everyday style.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "36",
    "name": "Midnight Crystal Trinity Studs",
    "price": 107075,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated crystal details set in polished artificial silver plated. A timeless addition to any jewelry collection.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "37",
    "name": "Glacial Crystal Symphony Drops",
    "price": 73463,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated crystal details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "38",
    "name": "Crimson Crystal Crescent Chandeliers",
    "price": 59224,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated crystal details set in polished artificial silver plated. Effortlessly elevates your everyday style.",
    "stock": 14,
    "isFeatured": false
  },
  {
    "id": "39",
    "name": "Aurora Petals Drops",
    "price": 191614,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated metal details set in polished artificial rose gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "40",
    "name": "Crystal Crystal Wave Hoops",
    "price": 111663,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated crystal details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "41",
    "name": "Stellar Glass Aura Chandeliers",
    "price": 158170,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial silver plated. A true testament to meticulous artistry.",
    "stock": 16,
    "isFeatured": false
  },
  {
    "id": "42",
    "name": "Gilded American Diamond Crescent Climbers",
    "price": 64448,
    "category": "Climbers",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated american diamond details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 18,
    "isFeatured": false
  },
  {
    "id": "43",
    "name": "Celeste Cubic Zirconia Blossom Hoops",
    "price": 58713,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated cubic zirconia details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "44",
    "name": "Modern Faux Pearl Tears Hoops",
    "price": 107097,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated faux pearl details set in polished artificial silver plated. Designed to catch the light from every angle.",
    "stock": 19,
    "isFeatured": false
  },
  {
    "id": "45",
    "name": "Celeste American Diamond Echo Chandeliers",
    "price": 183811,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated american diamond details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "46",
    "name": "Midnight Wave Chandeliers",
    "price": 152420,
    "category": "Chandeliers",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated metal details set in polished artificial rose gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 18,
    "isFeatured": false
  },
  {
    "id": "47",
    "name": "Luminous Pulse Studs",
    "price": 155666,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated metal details set in polished artificial silver plated. Designed to catch the light from every angle.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "48",
    "name": "Radiant Faux Pearl Crown Drops",
    "price": 180449,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated faux pearl details set in polished artificial rose gold plated. An opulent statement piece for the modern woman.",
    "stock": 2,
    "isFeatured": false
  },
  {
    "id": "49",
    "name": "Vintage Faux Pearl Trinity Hoops",
    "price": 184181,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated faux pearl details set in polished artificial oxidized silver. Effortlessly elevates your everyday style.",
    "stock": 15,
    "isFeatured": false
  },
  {
    "id": "50",
    "name": "Enchanted Faux Pearl Silhouette Chandeliers",
    "price": 52365,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated faux pearl details set in polished artificial silver plated. A true testament to meticulous artistry.",
    "stock": 2,
    "isFeatured": false
  }
];

const LOCAL_PRODUCTS_KEY = 'chilanka_products_inr_v3';
const LOCAL_ORDERS_KEY = 'chilanka_orders_inr_v3';

export const db = {
  getProducts: (): Product[] => {
    const data = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (!data) {
      localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    }
    return JSON.parse(data);
  },
  saveProducts: (products: Product[]) => {
    localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(products));
  },
  getOrders: (): Order[] => {
    const data = localStorage.getItem(LOCAL_ORDERS_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveOrders: (orders: Order[]) => {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
  },
  // Reset function to clear local storage and reload defaults
  resetProducts: () => {
    localStorage.removeItem(LOCAL_PRODUCTS_KEY);
    return db.getProducts();
  }
};
