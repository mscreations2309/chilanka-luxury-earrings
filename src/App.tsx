import React from 'react';
import { db } from './db';
import type { Product, Order } from './db';
import { Navbar } from './components/Navbar';
import { EarringShowcase } from './components/EarringShowcase';
import { AdminPanel } from './components/AdminPanel';
import { AdminAuth } from './components/AdminAuth';
import { CheckoutFlow } from './components/CheckoutFlow';
import type { CustomerInfo } from './components/CheckoutFlow';
import { UserAccount } from './components/UserAccount';
import confetti from 'canvas-confetti';
import logoImg from './assets/logo.png';

import { Routes, Route, useLocation } from 'react-router-dom';
import { auth, googleProvider, firestore } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function App() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [cart, setCart] = React.useState<{ product: Product; quantity: number }[]>(() => {
    const saved = localStorage.getItem('chilanka_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUser] = React.useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = React.useState(true);
  const [isCartLoaded, setIsCartLoaded] = React.useState(false);
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout';

  // Load database items on startup
  React.useEffect(() => {
    setProducts(db.getProducts());
    setOrders(db.getOrders());
  }, []);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
      
      if (currentUser) {
        setIsCartLoaded(false); // Reset while loading from DB
        // Fetch cart from Firestore
        try {
          const userDoc = await getDoc(doc(firestore, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.cart && Array.isArray(data.cart)) {
              setCart(prevCart => {
                const mergedMap = new Map();
                // 1. Add current local items to map
                prevCart.forEach(item => mergedMap.set(item.product.id, item));
                
                // 2. Add or merge cloud items
                data.cart.forEach((cloudItem: { product: Product; quantity: number }) => {
                  if (mergedMap.has(cloudItem.product.id)) {
                    const localItem = mergedMap.get(cloudItem.product.id);
                    // Merge by taking the higher quantity to avoid accidental cart clears or duplication explosions
                    mergedMap.set(cloudItem.product.id, { 
                      ...localItem, 
                      quantity: Math.max(localItem.quantity, cloudItem.quantity) 
                    });
                  } else {
                    mergedMap.set(cloudItem.product.id, cloudItem);
                  }
                });
                
                return Array.from(mergedMap.values());
              });
            }
          }
        } catch (e) {
          console.error("Error fetching cart from Firestore", e);
        } finally {
          setIsCartLoaded(true); // Finished loading
        }
      } else {
        setIsCartLoaded(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync cart to Firestore and localStorage when it changes
  React.useEffect(() => {
    // Always save to localStorage so guests don't lose their cart on refresh
    localStorage.setItem('chilanka_cart', JSON.stringify(cart));

    if (user && !isAuthLoading && isCartLoaded) {
      setDoc(doc(firestore, 'users', user.uid), { cart }, { merge: true })
        .catch(e => console.error("Error saving cart to Firestore", e));
    }
  }, [cart, user, isAuthLoading, isCartLoaded]);

  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    db.saveProducts(newProducts);
  };

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    db.saveOrders(newOrders);
  };

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#d4af37', '#f3e5ab', '#ffffff']
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  // Handled by links now, but checkout button still needs a way to navigate if it was a prop.
  // We'll update the Navbar to use `useNavigate()` directly for the checkout button, 
  // but for now we can just remove this function and handle it in the Navbar component.
  // Called when user places order from CheckoutFlow
  const handleOrderComplete = (customerInfo: CustomerInfo) => {
    const subtotal = cart.reduce((acc, c) => acc + c.product.price * c.quantity, 0);
    const deliveryFee = subtotal > 50000 ? 0 : 299;
    const total = subtotal + deliveryFee;

    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: user?.uid || undefined,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      items: [...cart],
      total,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-IN')
    };

    // Save to Firestore
    setDoc(doc(firestore, 'orders', newOrder.id), newOrder).catch(e => 
      console.error("Error saving order to Firestore", e)
    );

    handleUpdateOrders([newOrder, ...orders]);

    // Deduct stock
    const nextProducts = products.map(p => {
      const cartItem = cart.find(item => item.product.id === p.id);
      if (cartItem) {
        return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
      }
      return p;
    });
    handleUpdateProducts(nextProducts);
    setCart([]);

    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.4 },
      colors: ['#d4af37', '#f3e5ab', '#ffffff']
    });
  };

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setCart([]); // Clear local cart on logout
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hide navbar on checkout page for a clean focused experience */}
      {!isCheckout && (
        <Navbar
          cart={cart}
          removeFromCart={removeFromCart}
          user={user}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
        />
      )}

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={
            <>
              {/* Visual editorial hero panel */}
              <header style={{
                background: 'linear-gradient(rgba(0,0,0,0.6), rgba(10,10,10,1)), url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                padding: '6rem 2rem',
                textAlign: 'center',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem'
              }}>
                <div style={{ background: 'rgba(18, 18, 18, 0.8)', border: '1px solid var(--border-color)', padding: '2rem 3rem', borderRadius: '12px', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <img src={logoImg} alt="Chilanka Brand Logo" style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '1.2rem', border: '2px solid var(--gold-primary)' }} />
                  <h1 style={{ fontSize: '3rem', fontWeight: '300', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>CHILANKA</h1>
                  <span style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', textTransform: 'uppercase', letterSpacing: '0.4em' }}>Elegant Ear Wear Exclusives</span>
                </div>
              </header>

              <EarringShowcase products={products} addToCart={addToCart} />
            </>
          } />

          <Route path="/admin-secure-portal-987" element={
            <AdminAuth>
              <AdminPanel
                products={products}
                onUpdateProducts={handleUpdateProducts}
              />
            </AdminAuth>
          } />

          <Route path="/checkout" element={
            <CheckoutFlow
              cart={cart}
              user={user}
              onOrderComplete={handleOrderComplete}
            />
          } />

          <Route path="/account" element={
            user ? (
              <UserAccount user={user} onSignOut={handleSignOut} />
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem' }}>
                <h2 style={{ color: 'var(--gold-primary)' }}>Please sign in to view your account.</h2>
              </div>
            )
          } />
        </Routes>
      </main>

      {!isCheckout && (
        <footer style={{
          textAlign: 'center',
          padding: '3rem 2rem',
          borderTop: '1px solid var(--border-color)',
          color: 'var(--text-secondary)',
          fontSize: '0.8rem',
          background: 'var(--bg-secondary)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <p>© {new Date().getFullYear()} CHILANKA WITH GRACE. All Rights Reserved.</p>
          <p style={{ color: 'var(--text-muted)' }}>Premium Crafts & Gold Ear Wear Exclusives</p>
        </footer>
      )}
    </div>
  );
}
