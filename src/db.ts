export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Studs' | 'Hoops' | 'Drops' | 'Chandeliers' | 'Climbers';
  material: '18K Gold' | 'Sterling Silver' | 'Rose Gold' | 'Platinum';
  gemstone: 'None' | 'Diamond' | 'Pearl' | 'Emerald' | 'Sapphire' | 'Ruby';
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
    "name": "Graceful Ruby Symphony Chandeliers",
    "price": 186491,
    "category": "Chandeliers",
    "material": "Sterling Silver",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated ruby details set in polished artificial sterling silver. Effortlessly elevates your everyday style.",
    "stock": 28,
    "isFeatured": true
  },
  {
    "id": "2",
    "name": "Gilded Sapphire Frost Drops",
    "price": 47448,
    "category": "Drops",
    "material": "Rose Gold",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated sapphire details set in polished artificial rose gold. A true testament to meticulous artistry.",
    "stock": 2,
    "isFeatured": true
  },
  {
    "id": "3",
    "name": "Azure Emerald Crown Hoops",
    "price": 39869,
    "category": "Hoops",
    "material": "Rose Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated emerald details set in polished artificial rose gold. Designed to catch the light from every angle.",
    "stock": 4,
    "isFeatured": true
  },
  {
    "id": "4",
    "name": "Regal Emerald Echo Studs",
    "price": 37280,
    "category": "Studs",
    "material": "18K Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated emerald details set in polished artificial 18k gold. An opulent statement piece for the modern woman.",
    "stock": 24,
    "isFeatured": true
  },
  {
    "id": "5",
    "name": "Aurora Breeze Drops",
    "price": 53800,
    "category": "Drops",
    "material": "Rose Gold",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated metal details set in polished artificial rose gold. Offers the look of high jewelry without the weight.",
    "stock": 16,
    "isFeatured": true
  },
  {
    "id": "6",
    "name": "Imperial Emerald Wanderer Climbers",
    "price": 138285,
    "category": "Climbers",
    "material": "18K Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated emerald details set in polished artificial 18k gold. A timeless addition to any jewelry collection.",
    "stock": 19,
    "isFeatured": true
  },
  {
    "id": "7",
    "name": "Azure Ruby Halo Drops",
    "price": 120658,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated ruby details set in polished artificial 18k gold. Effortlessly elevates your everyday style.",
    "stock": 22,
    "isFeatured": false
  },
  {
    "id": "8",
    "name": "Radiant Sapphire Frost Chandeliers",
    "price": 68411,
    "category": "Chandeliers",
    "material": "Rose Gold",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated sapphire details set in polished artificial rose gold. Delivers unparalleled sophistication and charm.",
    "stock": 17,
    "isFeatured": false
  },
  {
    "id": "9",
    "name": "Aurelia Aura Chandeliers",
    "price": 64878,
    "category": "Chandeliers",
    "material": "18K Gold",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated metal details set in polished artificial 18k gold. Combines classic elegance with contemporary flair.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "10",
    "name": "Radiant Diamond Dew Climbers",
    "price": 87246,
    "category": "Climbers",
    "material": "Platinum",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated diamond details set in polished artificial platinum. Perfect for evening galas and special occasions.",
    "stock": 4,
    "isFeatured": false
  },
  {
    "id": "11",
    "name": "Gilded Emerald Pulse Chandeliers",
    "price": 107911,
    "category": "Chandeliers",
    "material": "Rose Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated emerald details set in polished artificial rose gold. Offers the look of high jewelry without the weight.",
    "stock": 15,
    "isFeatured": false
  },
  {
    "id": "12",
    "name": "Majestic Pearl Silhouette Climbers",
    "price": 43934,
    "category": "Climbers",
    "material": "Rose Gold",
    "gemstone": "Pearl",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated pearl details set in polished artificial rose gold. Combines classic elegance with contemporary flair.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "13",
    "name": "Imperial Sapphire Breeze Drops",
    "price": 75856,
    "category": "Drops",
    "material": "Rose Gold",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated sapphire details set in polished artificial rose gold. Offers the look of high jewelry without the weight.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "14",
    "name": "Crystal Pearl Crescent Climbers",
    "price": 37887,
    "category": "Climbers",
    "material": "Platinum",
    "gemstone": "Pearl",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated pearl details set in polished artificial platinum. An opulent statement piece for the modern woman.",
    "stock": 23,
    "isFeatured": false
  },
  {
    "id": "15",
    "name": "Luminous Pearl Rhythm Studs",
    "price": 130724,
    "category": "Studs",
    "material": "Sterling Silver",
    "gemstone": "Pearl",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated pearl details set in polished artificial sterling silver. A true testament to meticulous artistry.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "16",
    "name": "Celeste Ruby Breeze Drops",
    "price": 31696,
    "category": "Drops",
    "material": "Rose Gold",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated ruby details set in polished artificial rose gold. An opulent statement piece for the modern woman.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "17",
    "name": "Graceful Ruby Echo Chandeliers",
    "price": 185704,
    "category": "Chandeliers",
    "material": "Platinum",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated ruby details set in polished artificial platinum. Offers the look of high jewelry without the weight.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "18",
    "name": "Modern Diamond Orbit Chandeliers",
    "price": 65294,
    "category": "Chandeliers",
    "material": "Rose Gold",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated diamond details set in polished artificial rose gold. A timeless addition to any jewelry collection.",
    "stock": 21,
    "isFeatured": false
  },
  {
    "id": "19",
    "name": "Vintage Diamond Trinity Drops",
    "price": 30519,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated diamond details set in polished artificial 18k gold. Designed to catch the light from every angle.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "20",
    "name": "Modern Pearl Silhouette Studs",
    "price": 46952,
    "category": "Studs",
    "material": "Rose Gold",
    "gemstone": "Pearl",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated pearl details set in polished artificial rose gold. Delivers unparalleled sophistication and charm.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "21",
    "name": "Midnight Ruby Trinity Drops",
    "price": 150309,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated ruby details set in polished artificial 18k gold. Combines classic elegance with contemporary flair.",
    "stock": 26,
    "isFeatured": false
  },
  {
    "id": "22",
    "name": "Modern Emerald Echo Chandeliers",
    "price": 159718,
    "category": "Chandeliers",
    "material": "Rose Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated emerald details set in polished artificial rose gold. An opulent statement piece for the modern woman.",
    "stock": 14,
    "isFeatured": false
  },
  {
    "id": "23",
    "name": "Regal Ruby Frost Studs",
    "price": 101122,
    "category": "Studs",
    "material": "Platinum",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated ruby details set in polished artificial platinum. Combines classic elegance with contemporary flair.",
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "24",
    "name": "Twilight Orbit Hoops",
    "price": 109595,
    "category": "Hoops",
    "material": "18K Gold",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated metal details set in polished artificial 18k gold. Delivers unparalleled sophistication and charm.",
    "stock": 14,
    "isFeatured": false
  },
  {
    "id": "25",
    "name": "Opulent Ruby Aura Chandeliers",
    "price": 147192,
    "category": "Chandeliers",
    "material": "18K Gold",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated ruby details set in polished artificial 18k gold. A timeless addition to any jewelry collection.",
    "stock": 8,
    "isFeatured": false
  },
  {
    "id": "26",
    "name": "Azure Dew Chandeliers",
    "price": 62040,
    "category": "Chandeliers",
    "material": "18K Gold",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated metal details set in polished artificial 18k gold. A timeless addition to any jewelry collection.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "27",
    "name": "Enchanted Diamond Orbit Hoops",
    "price": 83722,
    "category": "Hoops",
    "material": "Rose Gold",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Hand-finished imitation pieces highlighting simulated diamond details set in polished artificial rose gold. An opulent statement piece for the modern woman.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "28",
    "name": "Luminous Aura Climbers",
    "price": 185332,
    "category": "Climbers",
    "material": "Sterling Silver",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated metal details set in polished artificial sterling silver. A timeless addition to any jewelry collection.",
    "stock": 22,
    "isFeatured": false
  },
  {
    "id": "29",
    "name": "Regal Sapphire Rhythm Drops",
    "price": 115643,
    "category": "Drops",
    "material": "Sterling Silver",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated sapphire details set in polished artificial sterling silver. Delivers unparalleled sophistication and charm.",
    "stock": 6,
    "isFeatured": false
  },
  {
    "id": "30",
    "name": "Crystal Emerald Echo Drops",
    "price": 56143,
    "category": "Drops",
    "material": "Platinum",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated emerald details set in polished artificial platinum. An opulent statement piece for the modern woman.",
    "stock": 12,
    "isFeatured": false
  },
  {
    "id": "31",
    "name": "Ethereal Diamond Symphony Drops",
    "price": 41989,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated diamond details set in polished artificial 18k gold. A true testament to meticulous artistry.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "32",
    "name": "Azure Sapphire Flame Drops",
    "price": 16966,
    "category": "Drops",
    "material": "Sterling Silver",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Sophisticated faux luxury presenting simulated sapphire details set in polished artificial sterling silver. Guaranteed to turn heads and spark conversations.",
    "stock": 4,
    "isFeatured": false
  },
  {
    "id": "33",
    "name": "Crystal Emerald Wave Hoops",
    "price": 173941,
    "category": "Hoops",
    "material": "Platinum",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated emerald details set in polished artificial platinum. A true testament to meticulous artistry.",
    "stock": 26,
    "isFeatured": false
  },
  {
    "id": "34",
    "name": "Imperial Sapphire Rhythm Climbers",
    "price": 66985,
    "category": "Climbers",
    "material": "18K Gold",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated sapphire details set in polished artificial 18k gold. A true testament to meticulous artistry.",
    "stock": 27,
    "isFeatured": false
  },
  {
    "id": "35",
    "name": "Divine Dew Studs",
    "price": 78053,
    "category": "Studs",
    "material": "Platinum",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated metal details set in polished artificial platinum. A timeless addition to any jewelry collection.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "36",
    "name": "Luminous Emerald Blossom Studs",
    "price": 171837,
    "category": "Studs",
    "material": "Sterling Silver",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Elegant and lightweight imitation jewelry showcasing simulated emerald details set in polished artificial sterling silver. Designed to catch the light from every angle.",
    "stock": 26,
    "isFeatured": false
  },
  {
    "id": "37",
    "name": "Opulent Ruby Silhouette Drops",
    "price": 41807,
    "category": "Drops",
    "material": "Sterling Silver",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated ruby details set in polished artificial sterling silver. Designed to catch the light from every angle.",
    "stock": 16,
    "isFeatured": false
  },
  {
    "id": "38",
    "name": "Graceful Pearl Breeze Drops",
    "price": 7691,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Pearl",
    "image": "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated pearl details set in polished artificial 18k gold. Designed to catch the light from every angle.",
    "stock": 10,
    "isFeatured": false
  },
  {
    "id": "39",
    "name": "Regal Ruby Halo Climbers",
    "price": 15232,
    "category": "Climbers",
    "material": "Sterling Silver",
    "gemstone": "Ruby",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated ruby details set in polished artificial sterling silver. Combines classic elegance with contemporary flair.",
    "stock": 26,
    "isFeatured": false
  },
  {
    "id": "40",
    "name": "Twilight Diamond Pulse Studs",
    "price": 117293,
    "category": "Studs",
    "material": "Sterling Silver",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated diamond details set in polished artificial sterling silver. A true testament to meticulous artistry.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "41",
    "name": "Imperial Tears Chandeliers",
    "price": 98682,
    "category": "Chandeliers",
    "material": "Sterling Silver",
    "gemstone": "None",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated metal details set in polished artificial sterling silver. Effortlessly elevates your everyday style.",
    "stock": 3,
    "isFeatured": false
  },
  {
    "id": "42",
    "name": "Majestic Emerald Petals Drops",
    "price": 4956,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "A stunning display of simulated brilliance featuring simulated emerald details set in polished artificial 18k gold. Guaranteed to turn heads and spark conversations.",
    "stock": 15,
    "isFeatured": false
  },
  {
    "id": "43",
    "name": "Divine Emerald Whispers Studs",
    "price": 46585,
    "category": "Studs",
    "material": "Sterling Silver",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=600&q=80",
    "description": "Masterfully designed faux pieces with simulated emerald details set in polished artificial sterling silver. Effortlessly elevates your everyday style.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "44",
    "name": "Crystal Pearl Blossom Climbers",
    "price": 104177,
    "category": "Climbers",
    "material": "Sterling Silver",
    "gemstone": "Pearl",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Premium artificial luxury crafted with simulated pearl details set in polished artificial sterling silver. Guaranteed to turn heads and spark conversations.",
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "45",
    "name": "Imperial Emerald Symphony Chandeliers",
    "price": 165142,
    "category": "Chandeliers",
    "material": "Rose Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated emerald details set in polished artificial rose gold. Effortlessly elevates your everyday style.",
    "stock": 24,
    "isFeatured": false
  },
  {
    "id": "46",
    "name": "Opulent Sapphire Halo Hoops",
    "price": 176428,
    "category": "Hoops",
    "material": "Sterling Silver",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=600&q=80",
    "description": "Exquisite artificial design adorned with simulated sapphire details set in polished artificial sterling silver. Effortlessly elevates your everyday style.",
    "stock": 9,
    "isFeatured": false
  },
  {
    "id": "47",
    "name": "Modern Emerald Aura Studs",
    "price": 104672,
    "category": "Studs",
    "material": "18K Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated emerald details set in polished artificial 18k gold. Guaranteed to turn heads and spark conversations.",
    "stock": 17,
    "isFeatured": false
  },
  {
    "id": "48",
    "name": "Graceful Emerald Orbit Drops",
    "price": 43312,
    "category": "Drops",
    "material": "18K Gold",
    "gemstone": "Emerald",
    "image": "https://images.unsplash.com/photo-1602751584552-8ba73aad10ee?auto=format&fit=crop&w=600&q=80",
    "description": "Modern artificial elegance showcasing simulated emerald details set in polished artificial 18k gold. Offers the look of high jewelry without the weight.",
    "stock": 26,
    "isFeatured": false
  },
  {
    "id": "49",
    "name": "Glacial Sapphire Crown Drops",
    "price": 71168,
    "category": "Drops",
    "material": "Rose Gold",
    "gemstone": "Sapphire",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Intricately detailed synthetic elements forming simulated sapphire details set in polished artificial rose gold. A true testament to meticulous artistry.",
    "stock": 25,
    "isFeatured": false
  },
  {
    "id": "50",
    "name": "Luminous Diamond Whispers Studs",
    "price": 177543,
    "category": "Studs",
    "material": "Platinum",
    "gemstone": "Diamond",
    "image": "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80",
    "description": "Bespoke artificial craftsmanship featuring simulated diamond details set in polished artificial platinum. Combines classic elegance with contemporary flair.",
    "stock": 2,
    "isFeatured": false
  }
];

const LOCAL_PRODUCTS_KEY = 'chilanka_products_inr_v2';
const LOCAL_ORDERS_KEY = 'chilanka_orders_inr_v2';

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
