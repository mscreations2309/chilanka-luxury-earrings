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
  userId?: string;
  customerName: string;
  customerEmail: string;
  items: { product: Product; quantity: number }[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  courierName?: string;
  trackingLink?: string;
  date: string;
}

const DEFAULT_PRODUCTS: Product[] = [
  {
    "id": "ai-1",
    "name": "Lavender Velvet Bow Drops",
    "price": 1299,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "None",
    "image": "/images/earring_1.jpg",
    "description": "Exquisite AI-enhanced premium jewelry photography. Elegant lavender bow drops set in polished gold plating with a luxurious finish.",
    "stock": 15,
    "isFeatured": true
  },
  {
    "id": "ai-2",
    "name": "Lavender Velvet Bow Hoops",
    "price": 1499,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "None",
    "image": "/images/earring_2.jpg",
    "description": "Exquisite AI-enhanced premium jewelry photography. Elegant lavender bow hoops set in polished gold plating with a luxurious finish.",
    "stock": 10,
    "isFeatured": true
  },
  {
    "id": "1",
    "name": "Timeless Crystal Crown Climbers",
    "price": 585,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated crystal details set in polished artificial gold plated. A timeless addition to any jewelry collection.",
    "stock": 9,
    "isFeatured": true
  },
  {
    "id": "2",
    "name": "Gilded Faux Pearl Charm Drops",
    "price": 266,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated faux pearl details set in polished artificial gold plated. Combines classic elegance with contemporary flair.",
    "stock": 24,
    "isFeatured": true
  },
  {
    "id": "3",
    "name": "Timeless Pulse Chandeliers",
    "price": 378,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated metal details set in polished artificial silver plated. Combines classic elegance with contemporary flair.",
    "stock": 3,
    "isFeatured": true
  },
  {
    "id": "4",
    "name": "Aurelia Glass Silhouette Hoops",
    "price": 648,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated glass details set in polished artificial gold plated. Perfect for evening galas and special occasions.",
    "stock": 28,
    "isFeatured": true
  },
  {
    "id": "5",
    "name": "Celeste American Diamond Rhythm Climbers",
    "price": 256,
    "category": "Climbers",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated american diamond details set in polished artificial oxidized silver. An opulent statement piece for the modern woman.",
    "stock": 28,
    "isFeatured": true
  },
  {
    "id": "6",
    "name": "Aurora American Diamond Flame Drops",
    "price": 535,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated american diamond details set in polished artificial gold plated. An opulent statement piece for the modern woman.",
    "stock": 14,
    "isFeatured": true
  },
  {
    "id": "7",
    "name": "Luminous Petals Studs",
    "price": 519,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated metal details set in polished artificial gold plated. A timeless addition to any jewelry collection.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "8",
    "name": "Azure Glass Breeze Drops",
    "price": 509,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial oxidized silver. Offers the look of high jewelry without the weight.",
    "stock": 16,
    "isFeatured": false
  },
  {
    "id": "9",
    "name": "Majestic Crystal Breeze Chandeliers",
    "price": 225,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated crystal details set in polished artificial gold plated. Offers the look of high jewelry without the weight.",
    "stock": 4,
    "isFeatured": false
  },
  {
    "id": "10",
    "name": "Gilded American Diamond Halo Drops",
    "price": 299,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated american diamond details set in polished artificial rose gold plated. Designed to catch the light from every angle.",
    "stock": 18,
    "isFeatured": false
  },
  {
    "id": "11",
    "name": "Crystal Crystal Blossom Hoops",
    "price": 499,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated crystal details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 4,
    "isFeatured": false
  },
  {
    "id": "12",
    "name": "Divine Cubic Zirconia Trinity Drops",
    "price": 128,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated cubic zirconia details set in polished artificial rose gold plated. Perfect for evening galas and special occasions.",
    "stock": 7,
    "isFeatured": false
  },
  {
    "id": "13",
    "name": "Vintage Glass Orbit Chandeliers",
    "price": 476,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated glass details set in polished artificial silver plated. A timeless addition to any jewelry collection.",
    "stock": 16,
    "isFeatured": false
  },
  {
    "id": "14",
    "name": "Aurelia American Diamond Wanderer Drops",
    "price": 638,
    "category": "Drops",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated american diamond details set in polished artificial silver plated. Combines classic elegance with contemporary flair.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "15",
    "name": "Radiant Faux Pearl Orbit Chandeliers",
    "price": 331,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial gold plated. Combines classic elegance with contemporary flair.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "16",
    "name": "Modern Glass Trinity Chandeliers",
    "price": 159,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated glass details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "17",
    "name": "Vintage Crescent Drops",
    "price": 421,
    "category": "Drops",
    "material": "Silver Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated metal details set in polished artificial silver plated. Combines classic elegance with contemporary flair.",
    "stock": 17,
    "isFeatured": false
  },
  {
    "id": "18",
    "name": "Velvet Cubic Zirconia Cascade Studs",
    "price": 605,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated cubic zirconia details set in polished artificial gold plated. A timeless addition to any jewelry collection.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "19",
    "name": "Glacial Cubic Zirconia Duet Chandeliers",
    "price": 352,
    "category": "Chandeliers",
    "material": "Oxidized Silver",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated cubic zirconia details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "20",
    "name": "Crimson Breeze Chandeliers",
    "price": 515,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated metal details set in polished artificial silver plated. Perfect for evening galas and special occasions.",
    "stock": 22,
    "isFeatured": false
  },
  {
    "id": "21",
    "name": "Graceful American Diamond Charm Hoops",
    "price": 111,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated american diamond details set in polished artificial oxidized silver. A true testament to meticulous artistry.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "22",
    "name": "Graceful Glass Whispers Studs",
    "price": 412,
    "category": "Studs",
    "material": "Oxidized Silver",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 19,
    "isFeatured": false
  },
  {
    "id": "23",
    "name": "Midnight Crystal Orbit Drops",
    "price": 640,
    "category": "Drops",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated crystal details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 23,
    "isFeatured": false
  },
  {
    "id": "24",
    "name": "Stellar Cubic Zirconia Flame Hoops",
    "price": 136,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated cubic zirconia details set in polished artificial gold plated. Perfect for evening galas and special occasions.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "25",
    "name": "Aurora Glass Aura Drops",
    "price": 472,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated glass details set in polished artificial rose gold plated. Combines classic elegance with contemporary flair.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "26",
    "name": "Twilight Cubic Zirconia Aura Studs",
    "price": 565,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated cubic zirconia details set in polished artificial gold plated. A true testament to meticulous artistry.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "27",
    "name": "Crimson Crystal Orbit Climbers",
    "price": 687,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated crystal details set in polished artificial rose gold plated. A timeless addition to any jewelry collection.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "28",
    "name": "Radiant Glass Frost Chandeliers",
    "price": 536,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated glass details set in polished artificial silver plated. Designed to catch the light from every angle.",
    "stock": 14,
    "isFeatured": false
  },
  {
    "id": "29",
    "name": "Azure Orbit Hoops",
    "price": 459,
    "category": "Hoops",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated metal details set in polished artificial rose gold plated. A true testament to meticulous artistry.",
    "stock": 23,
    "isFeatured": false
  },
  {
    "id": "30",
    "name": "Opulent Glass Wanderer Hoops",
    "price": 386,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated glass details set in polished artificial silver plated. Delivers unparalleled sophistication and charm.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "31",
    "name": "Aurora Crystal Whispers Climbers",
    "price": 529,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated crystal details set in polished artificial silver plated. Combines classic elegance with contemporary flair.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "32",
    "name": "Imperial Faux Pearl Crescent Studs",
    "price": 316,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated faux pearl details set in polished artificial silver plated. Designed to catch the light from every angle.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "33",
    "name": "Imperial Crystal Cascade Climbers",
    "price": 187,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated crystal details set in polished artificial silver plated. Designed to catch the light from every angle.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "34",
    "name": "Opulent Cubic Zirconia Dew Studs",
    "price": 419,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated cubic zirconia details set in polished artificial gold plated. Combines classic elegance with contemporary flair.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "35",
    "name": "Enchanted Crystal Petals Climbers",
    "price": 335,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated crystal details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "36",
    "name": "Glacial Faux Pearl Glimmer Drops",
    "price": 639,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated faux pearl details set in polished artificial oxidized silver. Offers the look of high jewelry without the weight.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "37",
    "name": "Imperial Crystal Silhouette Studs",
    "price": 115,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated crystal details set in polished artificial rose gold plated. A timeless addition to any jewelry collection.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "38",
    "name": "Opulent Crystal Orbit Studs",
    "price": 367,
    "category": "Studs",
    "material": "Oxidized Silver",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated crystal details set in polished artificial oxidized silver. Effortlessly elevates your everyday style.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "39",
    "name": "Crimson Faux Pearl Crescent Hoops",
    "price": 623,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated faux pearl details set in polished artificial gold plated. Offers the look of high jewelry without the weight.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "40",
    "name": "Imperial Faux Pearl Orbit Drops",
    "price": 474,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated faux pearl details set in polished artificial oxidized silver. Perfect for evening galas and special occasions.",
    "stock": 19,
    "isFeatured": false
  },
  {
    "id": "41",
    "name": "Aurelia American Diamond Crescent Drops",
    "price": 329,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated american diamond details set in polished artificial oxidized silver. Perfect for evening galas and special occasions.",
    "stock": 11,
    "isFeatured": false
  },
  {
    "id": "42",
    "name": "Majestic Crystal Pulse Hoops",
    "price": 524,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated crystal details set in polished artificial silver plated. Guaranteed to turn heads and spark conversations.",
    "stock": 15,
    "isFeatured": false
  },
  {
    "id": "43",
    "name": "Crimson Cubic Zirconia Dew Drops",
    "price": 388,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated cubic zirconia details set in polished artificial gold plated. Perfect for evening galas and special occasions.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "44",
    "name": "Gilded Wave Hoops",
    "price": 241,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated metal details set in polished artificial gold plated. A timeless addition to any jewelry collection.",
    "stock": 7,
    "isFeatured": false
  },
  {
    "id": "45",
    "name": "Divine Cubic Zirconia Rhythm Studs",
    "price": 536,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated cubic zirconia details set in polished artificial gold plated. Offers the look of high jewelry without the weight.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "46",
    "name": "Celeste Cubic Zirconia Glimmer Drops",
    "price": 613,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated cubic zirconia details set in polished artificial gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 20,
    "isFeatured": false
  },
  {
    "id": "47",
    "name": "Vintage Whispers Studs",
    "price": 576,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated metal details set in polished artificial rose gold plated. A timeless addition to any jewelry collection.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "48",
    "name": "Timeless Faux Pearl Whispers Hoops",
    "price": 166,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated faux pearl details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 27,
    "isFeatured": false
  },
  {
    "id": "49",
    "name": "Opulent Glass Tears Chandeliers",
    "price": 339,
    "category": "Chandeliers",
    "material": "Oxidized Silver",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial oxidized silver. Combines classic elegance with contemporary flair.",
    "stock": 11,
    "isFeatured": false
  },
  {
    "id": "50",
    "name": "Celeste Glass Wanderer Climbers",
    "price": 160,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial rose gold plated. Offers the look of high jewelry without the weight.",
    "stock": 5,
    "isFeatured": false
  }
];

const LOCAL_PRODUCTS_KEY = 'chilanka_products_inr_v6';
const LOCAL_ORDERS_KEY = 'chilanka_orders_inr_v6';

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
