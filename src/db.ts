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
    id: '1',
    name: 'Aurelia Pearl Drops',
    price: 32000,
    category: 'Drops',
    material: '18K Gold',
    gemstone: 'Pearl',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
    description: 'Bespoke baroque pearls suspended from geometric 18-karat textured gold studs. Individually hand-selected for unique organic luster.',
    stock: 12,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Celeste Diamond Studs',
    price: 78000,
    category: 'Studs',
    material: 'Platinum',
    gemstone: 'Diamond',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
    description: 'Flawless brilliant-cut diamonds cluster set in highly polished platinum basket mounts. Total weight 1.2 carats.',
    stock: 5,
    isFeatured: true
  },
  {
    id: '3',
    name: 'Empress Emerald Chandeliers',
    price: 125000,
    category: 'Chandeliers',
    material: '18K Gold',
    gemstone: 'Emerald',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=80',
    description: 'Ornate multi-tier cascading earrings featuring vibrant Colombian emerald teardrops and micro-pave diamond borders.',
    stock: 3,
    isFeatured: true
  },
  {
    id: '4',
    name: 'Elysian Rose Gold Hoops',
    price: 19500,
    category: 'Hoops',
    material: 'Rose Gold',
    gemstone: 'None',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Sleek, minimalist medium hoops formed with polished 18-karat rose gold tubing. Click-down secure latch closure.',
    stock: 25,
    isFeatured: false
  },
  {
    id: '5',
    name: 'Sapphire Wave Climbers',
    price: 43000,
    category: 'Climbers',
    material: 'Sterling Silver',
    gemstone: 'Sapphire',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80',
    description: 'Gracefully curved sterling silver ear climbers set with an ombre gradient of brilliant blue Ceylon sapphires.',
    stock: 8,
    isFeatured: false
  }
];

const LOCAL_PRODUCTS_KEY = 'chilanka_products_inr';
const LOCAL_ORDERS_KEY = 'chilanka_orders_inr';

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
    if (!data) {
      const initialOrders: Order[] = [
        {
          id: 'ORD-1049',
          customerName: 'Eleanor Vance',
          customerEmail: 'eleanor@vance.design',
          items: [{ product: DEFAULT_PRODUCTS[0], quantity: 1 }],
          total: 32000,
          status: 'Pending',
          date: new Date().toLocaleDateString()
        }
      ];
      localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(initialOrders));
      return initialOrders;
    }
    return JSON.parse(data);
  },
  saveOrders: (orders: Order[]) => {
    localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
  }
};
