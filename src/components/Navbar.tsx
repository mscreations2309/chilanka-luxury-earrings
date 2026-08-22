import React from 'react';
import { ShoppingBag, Settings2, Sparkles, X, Trash2 } from 'lucide-react';
import type { Product } from '../db';

import logoImg from '../assets/logo.jpg';

interface NavbarProps {
  currentView: 'shop' | 'admin';
  setView: (view: 'shop' | 'admin') => void;
  cart: { product: Product; quantity: number }[];
  removeFromCart: (productId: string) => void;
  checkout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setView,
  cart,
  removeFromCart,
  checkout
}) => {
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(10, 10, 10, 0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '1.2rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }} onClick={() => setView('shop')}>
        <img src={logoImg} alt="Chilanka Logo" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--gold-primary)' }} />
        <div>
          <h1 style={{
            fontSize: '1.4rem',
            color: 'var(--text-primary)',
            lineHeight: 1,
            fontWeight: 700,
            letterSpacing: '0.1em'
          }}>CHILANKA</h1>
          <span style={{
            fontSize: '0.65rem',
            color: 'var(--gold-primary)',
            textTransform: 'uppercase',
            letterSpacing: '0.25em'
          }}>With Grace</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <button
          onClick={() => setView(currentView === 'shop' ? 'admin' : 'shop')}
          style={{
            background: 'transparent',
            color: currentView === 'admin' ? 'var(--gold-primary)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.85rem',
            fontWeight: 500,
            cursor: 'pointer',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            transition: 'all 0.3s ease',
            border: currentView === 'admin' ? '1px solid var(--gold-primary)' : '1px solid transparent'
          }}
        >
          {currentView === 'shop' ? (
            <>
              <Settings2 size={16} />
              <span>Admin Dashboard</span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span>Enter Store</span>
            </>
          )}
        </button>

        {currentView === 'shop' && (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.5rem',
                position: 'relative'
              }}
            >
              <ShoppingBag size={22} style={{ color: totalItems > 0 ? 'var(--gold-primary)' : 'var(--text-primary)' }} />
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: 'var(--gold-primary)',
                  color: '#000',
                  fontSize: '0.7rem',
                  fontWeight: 'bold',
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {totalItems}
                </span>
              )}
            </button>

            {/* Shopping Cart Drawer Overlay */}
            {isCartOpen && (
              <>
                <div 
                  onClick={() => setIsCartOpen(false)} 
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.5)',
                    zIndex: 200
                  }}
                />
                <div className="glass-card" style={{
                  position: 'absolute',
                  right: 0,
                  top: '45px',
                  width: '380px',
                  maxHeight: '500px',
                  overflowY: 'auto',
                  padding: '1.5rem',
                  zIndex: 201,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ShoppingBag size={18} style={{ color: 'var(--gold-primary)' }} />
                      Shopping Drawer
                    </h3>
                    <button onClick={() => setIsCartOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' }}>
                      <X size={18} />
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)' }}>
                      <p>Your jewelry bag is currently empty.</p>
                    </div>
                  ) : (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto', maxHeight: '280px' }}>
                        {cart.map(item => (
                          <div key={item.product.id} style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                            <img src={item.product.image} alt={item.product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' }} />
                            <div style={{ flex: 1 }}>
                              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Qty: {item.quantity} × ₹{item.product.price.toLocaleString('en-IN')}</p>
                            </div>
                            <button onClick={() => removeFromCart(item.product.id)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                          <span style={{ fontWeight: 'bold', color: 'var(--gold-primary)' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
                        </div>
                        <button 
                          className="btn-gold" 
                          onClick={() => {
                            checkout();
                            setIsCartOpen(false);
                          }}
                          style={{ width: '100%' }}
                        >
                          Proceed to Checkout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
