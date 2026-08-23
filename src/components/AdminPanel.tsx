import React from 'react';
import type { Product, Order } from '../db';
import { Plus, Trash2, DollarSign, Package, ShoppingBag } from 'lucide-react';

import { firestore } from '../firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';

interface AdminPanelProps {
  products: Product[];
  onUpdateProducts: (newProducts: Product[]) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  onUpdateProducts
}) => {
  const [activeTab, setActiveTab] = React.useState<'products' | 'orders'>('products');
  const [orders, setOrders] = React.useState<Order[]>([]);
  
  React.useEffect(() => {
    const fetchOrders = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, 'orders'));
        const fetchedOrders: Order[] = [];
        querySnapshot.forEach((doc) => {
          fetchedOrders.push(doc.data() as Order);
        });
        // Simplistic sort by ID (which contains timestamp logic ideally) or just reverse
        setOrders(fetchedOrders.reverse());
      } catch (error) {
        console.error("Error fetching orders for admin:", error);
      }
    };
    fetchOrders();
  }, []);
  
  // Product state management
  const [newProduct, setNewProduct] = React.useState<Partial<Product>>({
    name: '',
    price: 150,
    category: 'Studs',
    material: 'Gold Plated',
    gemstone: 'None',
    image: '',
    description: '',
    stock: 10,
    isFeatured: false
  });

  // Stats calculation
  const totalRevenue = orders
    .filter(o => o.status === 'Delivered' || o.status === 'Shipped')
    .reduce((acc, curr) => acc + curr.total, 0);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.image) {
      alert('Please fill out Name and Image URL');
      return;
    }
    const created: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      price: Number(newProduct.price),
      category: newProduct.category as any,
      material: newProduct.material as any,
      gemstone: newProduct.gemstone as any,
      image: newProduct.image,
      description: newProduct.description || 'Custom crafted collection earring.',
      stock: Number(newProduct.stock),
      isFeatured: !!newProduct.isFeatured
    };
    onUpdateProducts([...products, created]);
    setNewProduct({
      name: '',
      price: 150,
      category: 'Studs',
      material: 'Gold Plated',
      gemstone: 'None',
      image: '',
      description: '',
      stock: 10,
      isFeatured: false
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to remove this product?')) {
      onUpdateProducts(products.filter(p => p.id !== id));
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: 'Pending' | 'Shipped' | 'Delivered') => {
    try {
      await setDoc(doc(firestore, 'orders', orderId), { status: newStatus }, { merge: true });
      const updated = orders.map(o => {
        if (o.id === orderId) {
          return { ...o, status: newStatus };
        }
        return o;
      });
      setOrders(updated);
    } catch (e) {
      console.error("Error updating order status in Firestore", e);
    }
  };

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1400px', margin: '0 auto' }} className="animate-fade">
      {/* Editorial Dashboard Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <span style={{ color: 'var(--gold-primary)', letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.75rem' }}>Management Console</span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '400', marginTop: '0.3rem' }}>Bespoke Store Analytics & Catalog</h2>
        </div>
      </div>

      {/* Analytics Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <DollarSign style={{ color: 'var(--gold-primary)' }} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Delivered/Shipped Revenue</p>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>₹{totalRevenue.toLocaleString('en-IN')}</h3>
          </div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <Package style={{ color: 'var(--gold-primary)' }} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Active Products Catalog</p>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>{products.length}</h3>
          </div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}>
            <ShoppingBag style={{ color: 'var(--gold-primary)' }} />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Customer Orders</p>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>{orders.length}</h3>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
        <button
          onClick={() => setActiveTab('products')}
          style={{
            background: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'products' ? '2px solid var(--gold-primary)' : '2px solid transparent',
            color: activeTab === 'products' ? '#fff' : 'var(--text-secondary)',
            padding: '0.8rem 1.5rem',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: activeTab === 'products' ? '600' : '400'
          }}
        >
          Product Catalog Management
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            background: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'orders' ? '2px solid var(--gold-primary)' : '2px solid transparent',
            color: activeTab === 'orders' ? '#fff' : 'var(--text-secondary)',
            padding: '0.8rem 1.5rem',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: activeTab === 'orders' ? '600' : '400'
          }}
        >
          Customer Orders Drawer
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'products' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', alignItems: 'start' }}>
          {/* Product Listing Table */}
          <div className="glass-card" style={{ padding: '2rem', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--gold-primary)' }}>
                  <th style={{ padding: '1rem 0.5rem' }}>Image</th>
                  <th style={{ padding: '1rem 0.5rem' }}>Name</th>
                  <th style={{ padding: '1rem 0.5rem' }}>Category</th>
                  <th style={{ padding: '1rem 0.5rem' }}>Price</th>
                  <th style={{ padding: '1rem 0.5rem' }}>Stock</th>
                  <th style={{ padding: '1rem 0.5rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.8rem 0.5rem' }}>
                      <img src={p.image} alt={p.name} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '4px' }} />
                    </td>
                    <td style={{ padding: '0.8rem 0.5rem', fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '0.8rem 0.5rem', color: 'var(--text-secondary)' }}>{p.category}</td>
                    <td style={{ padding: '0.8rem 0.5rem', color: 'var(--gold-primary)', fontWeight: 'bold' }}>₹{p.price.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '0.8rem 0.5rem' }}>{p.stock} units</td>
                    <td style={{ padding: '0.8rem 0.5rem' }}>
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          marginRight: '0.5rem',
                          transition: 'color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add New Product Form */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem', marginBottom: '1.5rem', color: 'var(--gold-primary)' }}>
              Add Earring Design
            </h3>
            <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Design Name *</label>
                <input
                  type="text"
                  required
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min="10"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Stock Quantity</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                    style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                  style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}
                >
                  <option value="Studs">Studs</option>
                  <option value="Hoops">Hoops</option>
                  <option value="Drops">Drops</option>
                  <option value="Chandeliers">Chandeliers</option>
                  <option value="Climbers">Climbers</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px', height: '80px', resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  id="isFeatured"
                  checked={newProduct.isFeatured}
                  onChange={(e) => setNewProduct({ ...newProduct, isFeatured: e.target.checked })}
                  style={{ accentColor: 'var(--gold-primary)' }}
                />
                <label htmlFor="isFeatured" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Feature in Showcase Grid</label>
              </div>

              <button type="submit" className="btn-gold" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                <Plus size={16} /> Add to Stock
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Orders Panel */
        <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-secondary)' }}>
              No orders have been received yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {orders.map(order => (
                <div key={order.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <h4 style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>{order.id}</h4>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placed on: {order.date}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.8rem' }}>Status:</span>
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                        style={{
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--gold-primary)',
                          color: '#fff',
                          padding: '0.3rem 0.6rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    <div>
                      <h5 style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Order Details</h5>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        {order.items.map(item => (
                          <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                            <span>{item.product.name} <span style={{ color: 'var(--text-secondary)' }}>x{item.quantity}</span></span>
                            <span>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: '1.5rem' }}>
                      <h5 style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Customer Profile</h5>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{order.customerName}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{order.customerEmail}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.8rem' }}>
                        <span>Total Paid:</span>
                        <span style={{ fontWeight: 'bold', color: 'var(--gold-primary)' }}>₹{order.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
