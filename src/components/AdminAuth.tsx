import React from 'react';
import { signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { Lock, LogOut } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface AdminAuthProps {
  children: React.ReactNode;
}

export const AdminAuth: React.FC<AdminAuthProps> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Authentication failed", error);
      alert("Failed to authenticate. Please try again.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <div style={{ color: 'var(--gold-primary)' }}>Loading...</div>
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!user) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(rgba(0,0,0,0.8), rgba(10,10,10,1)), url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
        <div style={{
          background: 'rgba(18, 18, 18, 0.9)',
          border: '1px solid var(--border-color)',
          padding: '3rem',
          borderRadius: '12px',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: '400px',
          width: '90%',
          textAlign: 'center'
        }}>
          <img src={logoImg} alt="Chilanka Brand Logo" style={{ width: '60px', height: '60px', borderRadius: '50%', marginBottom: '1.5rem', border: '2px solid var(--gold-primary)' }} />
          <Lock size={32} style={{ color: 'var(--gold-primary)', marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: '300', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Admin Portal</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>Sign in to access the Chilanka With Grace management console.</p>
          
          <button 
            className="btn-gold" 
            onClick={handleLogin}
            style={{ width: '100%', padding: '0.8rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  // Authenticated but NOT the authorized email
  if (user.email !== 'mani2309.iimt@gmail.com') {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <div style={{
          background: 'rgba(255, 50, 50, 0.05)',
          border: '1px solid rgba(255, 50, 50, 0.2)',
          padding: '3rem',
          borderRadius: '12px',
          maxWidth: '500px'
        }}>
          <Lock size={48} style={{ color: '#ff4444', marginBottom: '1rem', margin: '0 auto' }} />
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: '#ff4444' }}>Access Denied</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
            The account <strong>{user.email}</strong> is not authorized to access this portal. <br/>
            Only the registered administrator can access this page.
          </p>
          <button 
            className="btn-outline" 
            onClick={handleLogout}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <LogOut size={16} /> Sign out and try another account
          </button>
        </div>
      </div>
    );
  }

  // Authenticated and Authorized
  return (
    <>
      {/* Optional: A small persistent logout button for the admin */}
      <div style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 1000
      }}>
        <button 
          onClick={handleLogout}
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-secondary)',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '0.8rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--text-primary)';
            e.currentTarget.style.borderColor = 'var(--gold-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.borderColor = 'var(--border-color)';
          }}
        >
          <LogOut size={14} /> Sign Out ({user.email})
        </button>
      </div>
      {children}
    </>
  );
};
