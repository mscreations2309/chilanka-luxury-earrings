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
    "name": "Glacial Cubic Zirconia Charm Chandeliers",
    "price": 2961,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated cubic zirconia details set in polished artificial gold plated. Combines classic elegance with contemporary flair.",
    "stock": 14,
    "isFeatured": true
  },
  {
    "id": "2",
    "name": "Midnight Crystal Cascade Hoops",
    "price": 2130,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated crystal details set in polished artificial silver plated. A timeless addition to any jewelry collection.",
    "stock": 24,
    "isFeatured": true
  },
  {
    "id": "3",
    "name": "Glacial Wanderer Hoops",
    "price": 378,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated metal details set in polished artificial oxidized silver. Perfect for evening galas and special occasions.",
    "stock": 22,
    "isFeatured": true
  },
  {
    "id": "4",
    "name": "Aurelia Glass Crescent Hoops",
    "price": 3416,
    "category": "Hoops",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial silver plated. Guaranteed to turn heads and spark conversations.",
    "stock": 21,
    "isFeatured": true
  },
  {
    "id": "5",
    "name": "Graceful Cubic Zirconia Cascade Hoops",
    "price": 3304,
    "category": "Hoops",
    "material": "Oxidized Silver",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated cubic zirconia details set in polished artificial oxidized silver. A true testament to meticulous artistry.",
    "stock": 29,
    "isFeatured": true
  },
  {
    "id": "6",
    "name": "Imperial Echo Drops",
    "price": 2771,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated metal details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 29,
    "isFeatured": true
  },
  {
    "id": "7",
    "name": "Crystal Crystal Silhouette Drops",
    "price": 1291,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated crystal details set in polished artificial rose gold plated. A timeless addition to any jewelry collection.",
    "stock": 23,
    "isFeatured": false
  },
  {
    "id": "8",
    "name": "Graceful Crystal Glimmer Chandeliers",
    "price": 736,
    "category": "Chandeliers",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated crystal details set in polished artificial rose gold plated. Combines classic elegance with contemporary flair.",
    "stock": 7,
    "isFeatured": false
  },
  {
    "id": "9",
    "name": "Gilded American Diamond Silhouette Drops",
    "price": 1536,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated american diamond details set in polished artificial rose gold plated. An opulent statement piece for the modern woman.",
    "stock": 20,
    "isFeatured": false
  },
  {
    "id": "10",
    "name": "Azure Crystal Crown Studs",
    "price": 820,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated crystal details set in polished artificial rose gold plated. Offers the look of high jewelry without the weight.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "11",
    "name": "Graceful Glass Duet Studs",
    "price": 2984,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated glass details set in polished artificial rose gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 14,
    "isFeatured": false
  },
  {
    "id": "12",
    "name": "Midnight Crystal Aura Studs",
    "price": 3106,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated crystal details set in polished artificial gold plated. A timeless addition to any jewelry collection.",
    "stock": 15,
    "isFeatured": false
  },
  {
    "id": "13",
    "name": "Divine Cubic Zirconia Pulse Hoops",
    "price": 2124,
    "category": "Hoops",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated cubic zirconia details set in polished artificial rose gold plated. An opulent statement piece for the modern woman.",
    "stock": 16,
    "isFeatured": false
  },
  {
    "id": "14",
    "name": "Glacial American Diamond Echo Studs",
    "price": 1144,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated american diamond details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "15",
    "name": "Celeste Glass Breeze Climbers",
    "price": 922,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated glass details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 7,
    "isFeatured": false
  },
  {
    "id": "16",
    "name": "Modern Faux Pearl Wanderer Hoops",
    "price": 3474,
    "category": "Hoops",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated faux pearl details set in polished artificial rose gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "17",
    "name": "Graceful Glass Echo Climbers",
    "price": 2433,
    "category": "Climbers",
    "material": "Oxidized Silver",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated glass details set in polished artificial oxidized silver. Guaranteed to turn heads and spark conversations.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "18",
    "name": "Divine Cubic Zirconia Duet Hoops",
    "price": 2648,
    "category": "Hoops",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated cubic zirconia details set in polished artificial rose gold plated. Combines classic elegance with contemporary flair.",
    "stock": 4,
    "isFeatured": false
  },
  {
    "id": "19",
    "name": "Luminous Cubic Zirconia Aura Chandeliers",
    "price": 827,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated cubic zirconia details set in polished artificial gold plated. Combines classic elegance with contemporary flair.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "20",
    "name": "Graceful Cubic Zirconia Wanderer Chandeliers",
    "price": 3490,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated cubic zirconia details set in polished artificial gold plated. Effortlessly elevates your everyday style.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "21",
    "name": "Gilded Crystal Blossom Climbers",
    "price": 2548,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated crystal details set in polished artificial rose gold plated. Combines classic elegance with contemporary flair.",
    "stock": 22,
    "isFeatured": false
  },
  {
    "id": "22",
    "name": "Midnight Cascade Chandeliers",
    "price": 2589,
    "category": "Chandeliers",
    "material": "Rose Gold Plated",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated metal details set in polished artificial rose gold plated. An opulent statement piece for the modern woman.",
    "stock": 6,
    "isFeatured": false
  },
  {
    "id": "23",
    "name": "Timeless Faux Pearl Duet Drops",
    "price": 1024,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated faux pearl details set in polished artificial oxidized silver. Guaranteed to turn heads and spark conversations.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "24",
    "name": "Celeste Tears Chandeliers",
    "price": 688,
    "category": "Chandeliers",
    "material": "Oxidized Silver",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated metal details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 13,
    "isFeatured": false
  },
  {
    "id": "25",
    "name": "Vintage American Diamond Duet Climbers",
    "price": 2239,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated american diamond details set in polished artificial gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 7,
    "isFeatured": false
  },
  {
    "id": "26",
    "name": "Radiant Crystal Wave Climbers",
    "price": 1154,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated crystal details set in polished artificial gold plated. Perfect for evening galas and special occasions.",
    "stock": 6,
    "isFeatured": false
  },
  {
    "id": "27",
    "name": "Aurora Wanderer Climbers",
    "price": 607,
    "category": "Climbers",
    "material": "Oxidized Silver",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated metal details set in polished artificial oxidized silver. A timeless addition to any jewelry collection.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "28",
    "name": "Vintage American Diamond Glimmer Chandeliers",
    "price": 3396,
    "category": "Chandeliers",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated american diamond details set in polished artificial silver plated. Offers the look of high jewelry without the weight.",
    "stock": 13,
    "isFeatured": false
  },
  {
    "id": "29",
    "name": "Enchanted Crystal Wanderer Studs",
    "price": 1392,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated crystal details set in polished artificial gold plated. Designed to catch the light from every angle.",
    "stock": 23,
    "isFeatured": false
  },
  {
    "id": "30",
    "name": "Modern Crystal Halo Chandeliers",
    "price": 1649,
    "category": "Chandeliers",
    "material": "Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated crystal details set in polished artificial gold plated. An opulent statement piece for the modern woman.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "31",
    "name": "Ethereal Crystal Orbit Climbers",
    "price": 3089,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated crystal details set in polished artificial rose gold plated. Offers the look of high jewelry without the weight.",
    "stock": 8,
    "isFeatured": false
  },
  {
    "id": "32",
    "name": "Aurora Faux Pearl Duet Hoops",
    "price": 2290,
    "category": "Hoops",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated faux pearl details set in polished artificial gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 22,
    "isFeatured": false
  },
  {
    "id": "33",
    "name": "Aurora Cubic Zirconia Dew Hoops",
    "price": 2331,
    "category": "Hoops",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated cubic zirconia details set in polished artificial rose gold plated. A timeless addition to any jewelry collection.",
    "stock": 16,
    "isFeatured": false
  },
  {
    "id": "34",
    "name": "Majestic Glass Frost Drops",
    "price": 991,
    "category": "Drops",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated glass details set in polished artificial gold plated. Guaranteed to turn heads and spark conversations.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "35",
    "name": "Majestic Glass Pulse Studs",
    "price": 2102,
    "category": "Studs",
    "material": "Silver Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated glass details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "36",
    "name": "Crystal American Diamond Aura Climbers",
    "price": 465,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated american diamond details set in polished artificial silver plated. Guaranteed to turn heads and spark conversations.",
    "stock": 18,
    "isFeatured": false
  },
  {
    "id": "37",
    "name": "Regal Crystal Silhouette Climbers",
    "price": 2098,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated crystal details set in polished artificial silver plated. Perfect for evening galas and special occasions.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "38",
    "name": "Ethereal Faux Pearl Trinity Studs",
    "price": 2017,
    "category": "Studs",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated faux pearl details set in polished artificial gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 11,
    "isFeatured": false
  },
  {
    "id": "39",
    "name": "Enchanted Faux Pearl Flame Climbers",
    "price": 3405,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated faux pearl details set in polished artificial gold plated. An opulent statement piece for the modern woman.",
    "stock": 23,
    "isFeatured": false
  },
  {
    "id": "40",
    "name": "Crimson Crystal Glimmer Chandeliers",
    "price": 2525,
    "category": "Chandeliers",
    "material": "Oxidized Silver",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated crystal details set in polished artificial oxidized silver. Guaranteed to turn heads and spark conversations.",
    "stock": 8,
    "isFeatured": false
  },
  {
    "id": "41",
    "name": "Twilight Crystal Blossom Climbers",
    "price": 1310,
    "category": "Climbers",
    "material": "Oxidized Silver",
    "gemstone": "Crystal",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated crystal details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 11,
    "isFeatured": false
  },
  {
    "id": "42",
    "name": "Regal Wave Drops",
    "price": 2112,
    "category": "Drops",
    "material": "Oxidized Silver",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated metal details set in polished artificial oxidized silver. Delivers unparalleled sophistication and charm.",
    "stock": 5,
    "isFeatured": false
  },
  {
    "id": "43",
    "name": "Radiant Faux Pearl Crown Studs",
    "price": 2162,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated faux pearl details set in polished artificial rose gold plated. Delivers unparalleled sophistication and charm.",
    "stock": 7,
    "isFeatured": false
  },
  {
    "id": "44",
    "name": "Radiant Glass Charm Drops",
    "price": 529,
    "category": "Drops",
    "material": "Rose Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial rose gold plated. Effortlessly elevates your everyday style.",
    "stock": 13,
    "isFeatured": false
  },
  {
    "id": "45",
    "name": "Azure Faux Pearl Dew Climbers",
    "price": 3348,
    "category": "Climbers",
    "material": "Rose Gold Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated faux pearl details set in polished artificial rose gold plated. Effortlessly elevates your everyday style.",
    "stock": 27,
    "isFeatured": false
  },
  {
    "id": "46",
    "name": "Stellar American Diamond Silhouette Studs",
    "price": 582,
    "category": "Studs",
    "material": "Oxidized Silver",
    "gemstone": "American Diamond",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated american diamond details set in polished artificial oxidized silver. Designed to catch the light from every angle.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "47",
    "name": "Regal Cubic Zirconia Duet Studs",
    "price": 2335,
    "category": "Studs",
    "material": "Rose Gold Plated",
    "gemstone": "Cubic Zirconia",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated cubic zirconia details set in polished artificial rose gold plated. A timeless addition to any jewelry collection.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "48",
    "name": "Aurelia Glass Breeze Climbers",
    "price": 3442,
    "category": "Climbers",
    "material": "Gold Plated",
    "gemstone": "Glass",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated glass details set in polished artificial gold plated. Perfect for evening galas and special occasions.",
    "stock": 29,
    "isFeatured": false
  },
  {
    "id": "49",
    "name": "Vintage Faux Pearl Frost Drops",
    "price": 677,
    "category": "Drops",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated faux pearl details set in polished artificial silver plated. An opulent statement piece for the modern woman.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "50",
    "name": "Divine Faux Pearl Echo Climbers",
    "price": 2165,
    "category": "Climbers",
    "material": "Silver Plated",
    "gemstone": "Faux Pearl",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated faux pearl details set in polished artificial silver plated. Perfect for evening galas and special occasions.",
    "stock": 22,
    "isFeatured": false
  }
];

const LOCAL_PRODUCTS_KEY = 'chilanka_products_inr_v4';
const LOCAL_ORDERS_KEY = 'chilanka_orders_inr_v4';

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
