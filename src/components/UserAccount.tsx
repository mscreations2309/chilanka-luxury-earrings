import React from 'react';
import type { User } from 'firebase/auth';
import type { CustomerInfo } from './CheckoutFlow';
import type { Order } from '../db';
import { firestore } from '../firebase';
import { doc, getDoc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { User as UserIcon, Package, LogOut, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserAccountProps {
  user: User;
  onSignOut: () => void;
}

type Tab = 'profile' | 'orders';

export const UserAccount: React.FC<UserAccountProps> = ({ user, onSignOut }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState<Tab>('orders');
  const [profile, setProfile] = React.useState<CustomerInfo>({
    name: user.displayName || '',
    email: user.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'upi',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [saveMessage, setSaveMessage] = React.useState('');

  React.useEffect(() => {
    let isMounted = true;
    
    // Safety timeout in case Firestore isn't initialized on the Firebase console
    const timeoutId = setTimeout(() => {
      if (isMounted) {
        setIsLoading(false);
        setErrorMsg('Could not connect to the database. If you are the admin, please ensure "Firestore Database" is created and enabled in your Firebase Console.');
      }
    }, 6000);

    const fetchData = async () => {
      try {
        // Run profile and order queries in parallel
        const profilePromise = getDoc(doc(firestore, 'users', user.uid));
        const ordersPromise = getDocs(query(collection(firestore, 'orders'), where('userId', '==', user.uid)));
        
        const [userDoc, querySnapshot] = await Promise.all([profilePromise, ordersPromise]);
        
        if (!isMounted) return;

        if (userDoc.exists() && userDoc.data().profile) {
          setProfile(prev => ({ ...prev, ...userDoc.data().profile }));
        }

        const fetchedOrders: Order[] = [];
        querySnapshot.forEach((doc) => {
          fetchedOrders.push(doc.data() as Order);
        });
        
        setOrders(fetchedOrders.reverse());
      } catch (error) {
        console.error("Error fetching account data:", error);
        if (isMounted) setErrorMsg('An error occurred while loading your account.');
      } finally {
        if (isMounted) {
          clearTimeout(timeoutId);
          setIsLoading(false);
        }
      }
    };

    fetchData();
    return () => { 
      isMounted = false; 
      clearTimeout(timeoutId);
    };
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setDoc(doc(firestore, 'users', user.uid), { profile }, { merge: true });
      setSaveMessage('Profile saved successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      console.error("Error saving profile:", error);
      setSaveMessage('Error saving profile.');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 1rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--border-color)',
    color: '#fff',
    borderRadius: '8px',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    marginBottom: '1rem'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '0.4rem',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem'
  };

  if (isLoading) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--gold-primary)' }}>Loading account...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: '#ef4444', fontSize: '1.2rem', maxWidth: '600px' }}>{errorMsg}</p>
        <button className="btn-outline" onClick={() => navigate('/')}>Return to Store</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
      <button 
        className="btn-outline" 
        onClick={() => navigate('/')} 
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}
      >
        <ChevronLeft size={16} /> Back to Store
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
        {user.photoURL ? (
          <img src={user.photoURL} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', border: '2px solid var(--gold-primary)' }} />
        ) : (
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--gold-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000' }}>
            <UserIcon size={40} />
          </div>
        )}
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '300', margin: '0 0 0.5rem 0' }}>Welcome, {user.displayName || 'Guest'}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{user.email}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Sidebar */}
        <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button 
            onClick={() => setActiveTab('orders')}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem', 
              background: activeTab === 'orders' ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
              border: `1px solid ${activeTab === 'orders' ? 'var(--gold-primary)' : 'transparent'}`,
              color: activeTab === 'orders' ? 'var(--gold-primary)' : '#fff',
              borderRadius: '8px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s'
            }}
          >
            <Package size={20} /> My Orders
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem', 
              background: activeTab === 'profile' ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
              border: `1px solid ${activeTab === 'profile' ? 'var(--gold-primary)' : 'transparent'}`,
              color: activeTab === 'profile' ? 'var(--gold-primary)' : '#fff',
              borderRadius: '8px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s'
            }}
          >
            <UserIcon size={20} /> Profile Details
          </button>
          <button 
            onClick={() => { onSignOut(); navigate('/'); }}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '1rem', 
              background: 'transparent', border: '1px solid transparent',
              color: '#ef4444', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', marginTop: 'auto'
            }}
          >
            <LogOut size={20} /> Sign Out
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: '3 1 500px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem' }}>
          
          {activeTab === 'orders' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '300', margin: '0 0 2rem 0', color: 'var(--gold-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Order History</h2>
              
              {orders.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)' }}>You haven't placed any orders yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {orders.map(order => (
                    <div key={order.id} style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 0.2rem 0' }}>Order Placed</p>
                          <p style={{ margin: 0, fontWeight: '500' }}>{order.date}</p>
                        </div>
                        <div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 0.2rem 0' }}>Total</p>
                          <p style={{ margin: 0, fontWeight: '500' }}>₹{order.total.toLocaleString('en-IN')}</p>
                        </div>
                        <div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0 0 0.2rem 0' }}>Order #</p>
                          <p style={{ margin: 0, fontWeight: '500', color: 'var(--gold-primary)' }}>{order.id}</p>
                        </div>
                      </div>
                      
                      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                          <span style={{ 
                            padding: '0.3rem 0.8rem', 
                            borderRadius: '20px', 
                            fontSize: '0.85rem',
                            display: 'inline-block',
                            background: order.status === 'Delivered' ? 'rgba(34, 197, 94, 0.1)' : (order.status === 'Shipped' || order.status === 'Out for Delivery' ? 'rgba(59, 130, 246, 0.1)' : order.status === 'Cancelled' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(212, 175, 55, 0.1)'),
                            color: order.status === 'Delivered' ? '#4ade80' : (order.status === 'Shipped' || order.status === 'Out for Delivery' ? '#60a5fa' : order.status === 'Cancelled' ? '#ef4444' : 'var(--gold-primary)')
                          }}>
                            {order.status}
                          </span>
                          
                          {(order.courierName || order.trackingLink) && (
                            <div style={{ marginTop: '0.8rem', fontSize: '0.85rem' }}>
                              {order.courierName && <p style={{ margin: '0 0 0.3rem 0', color: 'var(--text-secondary)' }}>Courier: <span style={{ color: '#fff' }}>{order.courierName}</span></p>}
                              {order.trackingLink && <a href={order.trackingLink} target="_blank" rel="noreferrer" style={{ color: '#60a5fa', textDecoration: 'none' }}>Track Package →</a>}
                            </div>
                          )}
                        </div>
                        
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'right' }}>
                          {order.items.length} item(s)
                          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
                            {order.items.map(item => (
                              <div key={item.product.id}>{item.product.name} (x{item.quantity})</div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '300', margin: '0 0 2rem 0', color: 'var(--gold-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Profile Details</h2>
              <form onSubmit={handleSaveProfile}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <input style={inputStyle} value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} required />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input style={inputStyle} value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}>Address</label>
                    <input style={inputStyle} value={profile.address} onChange={e => setProfile({...profile, address: e.target.value})} />
                  </div>
                  <div>
                    <label style={labelStyle}>City</label>
                    <input style={inputStyle} value={profile.city} onChange={e => setProfile({...profile, city: e.target.value})} />
                  </div>
                  <div>
                    <label style={labelStyle}>PIN Code</label>
                    <input style={inputStyle} value={profile.pincode} onChange={e => setProfile({...profile, pincode: e.target.value})} />
                  </div>
                </div>
                
                <button type="submit" className="btn-gold" style={{ marginTop: '1rem' }}>
                  Save Changes
                </button>
                {saveMessage && <span style={{ marginLeft: '1rem', color: 'var(--gold-primary)', fontSize: '0.9rem' }}>{saveMessage}</span>}
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
