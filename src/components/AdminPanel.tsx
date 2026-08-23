import React from 'react';
import type { Product, Order } from '../db';
import { Plus, Trash2, DollarSign, ShoppingBag, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { firestore } from '../firebase';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import type { CustomerInfo } from './CheckoutFlow';

interface AdminPanelProps {
  products: Product[];
  onUpdateProducts: (newProducts: Product[]) => void;
}

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  profile?: CustomerInfo;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  onUpdateProducts
}) => {
  const [activeTab, setActiveTab] = React.useState<'overview' | 'products' | 'orders' | 'users'>('overview');
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [users, setUsers] = React.useState<UserProfile[]>([]);
  
  // Tracking modal state
  const [trackingModalOpen, setTrackingModalOpen] = React.useState(false);
  const [trackingOrder, setTrackingOrder] = React.useState<Order | null>(null);
  const [courierName, setCourierName] = React.useState('');
  const [trackingLink, setTrackingLink] = React.useState('');
  const [trackingStatus, setTrackingStatus] = React.useState<Order['status']>('Shipped');

  React.useEffect(() => {
    const fetchOrdersAndUsers = async () => {
      try {
        const orderSnapshot = await getDocs(collection(firestore, 'orders'));
        const fetchedOrders: Order[] = [];
        orderSnapshot.forEach((doc) => fetchedOrders.push(doc.data() as Order));
        setOrders(fetchedOrders.reverse());

        const userSnapshot = await getDocs(collection(firestore, 'users'));
        const fetchedUsers: UserProfile[] = [];
        userSnapshot.forEach((doc) => {
          fetchedUsers.push({ uid: doc.id, ...doc.data() } as UserProfile);
        });
        setUsers(fetchedUsers);
      } catch (error) {
        console.error("Error fetching data for admin:", error);
      }
    };
    fetchOrdersAndUsers();
  }, []);
  
  // Product state management
  const [newProduct, setNewProduct] = React.useState<Partial<Product>>({
    name: '', price: 150, category: 'Studs', material: 'Gold Plated', gemstone: 'None',
    image: '', description: '', stock: 10, isFeatured: false
  });

  // Stats calculation
  const totalRevenue = orders
    .filter(o => o.status === 'Delivered' || o.status === 'Shipped' || o.status === 'Processing' || o.status === 'Pending')
    .reduce((acc, curr) => acc + curr.total, 0);
    
  const lowStockProducts = products.filter(p => p.stock < 5);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.image) return;
    const created: Product = {
      id: Date.now().toString(),
      name: newProduct.name, price: Number(newProduct.price), category: newProduct.category as any,
      material: newProduct.material as any, gemstone: newProduct.gemstone as any,
      image: newProduct.image, description: newProduct.description || 'Custom crafted collection earring.',
      stock: Number(newProduct.stock), isFeatured: !!newProduct.isFeatured
    };
    onUpdateProducts([...products, created]);
    setNewProduct({ name: '', price: 150, category: 'Studs', material: 'Gold Plated', gemstone: 'None', image: '', description: '', stock: 10, isFeatured: false });
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to remove this product?')) {
      onUpdateProducts(products.filter(p => p.id !== id));
    }
  };

  const handleUpdateStock = (id: string, newStock: number) => {
    onUpdateProducts(products.map(p => p.id === id ? { ...p, stock: newStock } : p));
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    if (newStatus === 'Shipped' || newStatus === 'Out for Delivery') {
      const order = orders.find(o => o.id === orderId);
      if (order) {
        setTrackingOrder(order);
        setTrackingStatus(newStatus);
        setCourierName(order.courierName || '');
        setTrackingLink(order.trackingLink || '');
        setTrackingModalOpen(true);
        return;
      }
    }
    
    // Direct status update without tracking
    updateOrderInDb(orderId, { status: newStatus });
  };
  
  const submitTrackingUpdate = async () => {
    if (trackingOrder) {
      await updateOrderInDb(trackingOrder.id, { 
        status: trackingStatus, 
        courierName, 
        trackingLink 
      });
      setTrackingModalOpen(false);
    }
  };
  
  const updateOrderInDb = async (orderId: string, updates: Partial<Order>) => {
    try {
      await setDoc(doc(firestore, 'orders', orderId), updates, { merge: true });
      const updatedOrders = orders.map(o => o.id === orderId ? { ...o, ...updates } : o);
      setOrders(updatedOrders);
    } catch (e) {
      console.error("Error updating order", e);
    }
  };

  const tabStyle = (tabName: string) => ({
    background: 'transparent',
    border: 'none',
    borderBottom: activeTab === tabName ? '2px solid var(--gold-primary)' : '2px solid transparent',
    color: activeTab === tabName ? '#fff' : 'var(--text-secondary)',
    padding: '0.8rem 1.5rem',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: activeTab === tabName ? 600 : 400
  });

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1400px', margin: '0 auto' }} className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <span style={{ color: 'var(--gold-primary)', letterSpacing: '0.15em', textTransform: 'uppercase', fontSize: '0.75rem' }}>Enterprise Management Console</span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 400, marginTop: '0.3rem' }}>Chilanka Admin ERP</h2>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem', overflowX: 'auto' }}>
        <button onClick={() => setActiveTab('overview')} style={tabStyle('overview')}>Overview</button>
        <button onClick={() => setActiveTab('orders')} style={tabStyle('orders')}>Orders ({orders.length})</button>
        <button onClick={() => setActiveTab('products')} style={tabStyle('products')}>Inventory</button>
        <button onClick={() => setActiveTab('users')} style={tabStyle('users')}>Customers ({users.length})</button>
      </div>

      {activeTab === 'overview' && (
        <div className="animate-fade">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}><DollarSign style={{ color: 'var(--gold-primary)' }} /></div>
              <div><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Total Revenue</p><h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>₹{totalRevenue.toLocaleString('en-IN')}</h3></div>
            </div>
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}><ShoppingBag style={{ color: 'var(--gold-primary)' }} /></div>
              <div><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Total Orders</p><h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>{orders.length}</h3></div>
            </div>
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}><Users style={{ color: 'var(--gold-primary)' }} /></div>
              <div><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Registered Users</p><h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>{users.length}</h3></div>
            </div>
            <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%' }}><TrendingUp style={{ color: 'var(--gold-primary)' }} /></div>
              <div><p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Avg Order Value</p><h3 style={{ fontSize: '1.8rem', color: 'var(--gold-primary)' }}>₹{orders.length ? Math.round(totalRevenue / orders.length).toLocaleString('en-IN') : 0}</h3></div>
            </div>
          </div>
          
          {lowStockProducts.length > 0 && (
            <div style={{ border: '1px solid #ef4444', borderRadius: '12px', padding: '1.5rem', background: 'rgba(239, 68, 68, 0.05)', marginBottom: '2rem' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginTop: 0 }}><AlertCircle /> Low Stock Alerts</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {lowStockProducts.map(p => (
                  <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(239,68,68,0.1)' }}>
                    <span>{p.name}</span> <span style={{ color: '#ef4444', fontWeight: 'bold' }}>{p.stock} remaining</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--gold-primary)' }}>
                <th style={{ padding: '1rem' }}>Customer</th>
                <th style={{ padding: '1rem' }}>Email / Phone</th>
                <th style={{ padding: '1rem' }}>City</th>
                <th style={{ padding: '1rem' }}>Total Orders</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => {
                const userOrders = orders.filter(o => o.userId === u.uid);
                return (
                  <tr key={u.uid} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '1rem' }}>{u.profile?.name || u.displayName || 'Unknown'}</td>
                    <td style={{ padding: '1rem' }}>{u.email}<br/><span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{u.profile?.phone}</span></td>
                    <td style={{ padding: '1rem' }}>{u.profile?.city || '-'}</td>
                    <td style={{ padding: '1rem', color: 'var(--gold-primary)', fontWeight: 'bold' }}>{userOrders.length}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'products' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
            <h3 style={{ color: 'var(--gold-primary)', marginBottom: '1.5rem', fontWeight: 300 }}>Quick Inventory</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {products.map(product => (
                <div key={product.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                    <div>
                      <p style={{ margin: 0, fontWeight: 500 }}>{product.name}</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>₹{product.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Stock:</span>
                      <input 
                        type="number" 
                        value={product.stock}
                        onChange={(e) => handleUpdateStock(product.id, Number(e.target.value))}
                        style={{ width: '60px', padding: '0.3rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}
                      />
                    </div>
                    <button onClick={() => handleDeleteProduct(product.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.5rem' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card animate-fade" style={{ padding: '2rem', height: 'fit-content' }}>
            <h3 style={{ color: 'var(--gold-primary)', marginBottom: '1.5rem', fontWeight: 300 }}>Add New Product</h3>
            <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Product Name *</label>
                <input type="text" required value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Price (₹) *</label>
                  <input type="number" required min="0" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Stock Quantity</label>
                  <input type="number" required min="0" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: Number(e.target.value) })} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Category</label>
                <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }}>
                  <option value="Studs">Studs</option>
                  <option value="Hoops">Hoops</option>
                  <option value="Drops">Drops</option>
                  <option value="Chandeliers">Chandeliers</option>
                  <option value="Climbers">Climbers</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Image URL *</label>
                <input type="url" required value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }} />
              </div>
              <button type="submit" className="btn-gold" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
                <Plus size={16} /> Add to Stock
              </button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {orders.map(order => (
              <div key={order.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem', background: 'rgba(255,255,255,0.01)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h4 style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>{order.id}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placed on: {order.date}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginRight: '0.8rem' }}>Status:</span>
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                      style={{ background: 'var(--bg-primary)', border: '1px solid var(--gold-primary)', color: '#fff', padding: '0.3rem 0.6rem', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                  <div>
                    <h5 style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Items</h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {order.items.map(item => (
                        <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                          <span>{item.product.name} <span style={{ color: 'var(--text-secondary)' }}>x{item.quantity}</span></span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Customer</h5>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{order.customerName}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{order.customerEmail}</p>
                    <p style={{ fontSize: '0.9rem', marginTop: '1rem' }}>Total: <span style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>₹{order.total.toLocaleString('en-IN')}</span></p>
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Tracking Info</h5>
                    {order.courierName || order.trackingLink ? (
                      <>
                        <p style={{ fontSize: '0.85rem', margin: '0 0 0.5rem 0' }}><span style={{ color: 'var(--text-secondary)' }}>Courier:</span> {order.courierName}</p>
                        <a href={order.trackingLink} target="_blank" rel="noreferrer" style={{ fontSize: '0.85rem', color: '#60a5fa', textDecoration: 'none' }}>View Tracking</a>
                      </>
                    ) : (
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No tracking info added.</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tracking Modal */}
      {trackingModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-card" style={{ width: '400px', padding: '2rem' }}>
            <h3 style={{ color: 'var(--gold-primary)', marginTop: 0 }}>Add Tracking Details</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>For Order #{trackingOrder?.id}</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Courier Name</label>
                <input type="text" value={courierName} onChange={e => setCourierName(e.target.value)} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }} placeholder="e.g. BlueDart" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Tracking URL or AWB</label>
                <input type="text" value={trackingLink} onChange={e => setTrackingLink(e.target.value)} style={{ width: '100%', padding: '0.6rem', background: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '4px' }} placeholder="https://..." />
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button onClick={() => setTrackingModalOpen(false)} style={{ background: 'transparent', border: '1px solid var(--border-color)', color: '#fff', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
              <button onClick={submitTrackingUpdate} className="btn-gold" style={{ padding: '0.5rem 1rem' }}>Update Status</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
