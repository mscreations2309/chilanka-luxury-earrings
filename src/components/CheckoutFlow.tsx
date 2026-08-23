import React from 'react';
import type { Product } from '../db';
import { ChevronRight, ChevronLeft, Check, MapPin, CreditCard, Package, Phone, User, Mail, Home, Landmark, QrCode, Truck } from 'lucide-react';

interface CartItem {
  product: Product;
  quantity: number;
}

import { doc, getDoc, setDoc } from 'firebase/firestore';
import { firestore } from '../firebase';
import type { User as FirebaseUser } from 'firebase/auth';

interface CheckoutFlowProps {
  cart: CartItem[];
  user?: FirebaseUser | null;
  onOrderComplete: (customerInfo: CustomerInfo) => void;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'upi' | 'card' | 'cod';
  upiId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

type Step = 'address' | 'payment' | 'review' | 'success';

import { useNavigate } from 'react-router-dom';

export const CheckoutFlow: React.FC<CheckoutFlowProps> = ({ cart, user, onOrderComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = React.useState<Step>('address');
  const [saveProfile, setSaveProfile] = React.useState(true);
  const [customerInfo, setCustomerInfo] = React.useState<CustomerInfo>({
    name: '',
    email: '',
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
  const [errors, setErrors] = React.useState<Partial<CustomerInfo>>({});

  // Fetch saved profile on mount
  React.useEffect(() => {
    if (user) {
      setCustomerInfo(prev => ({
        ...prev,
        name: user.displayName || prev.name,
        email: user.email || prev.email
      }));

      getDoc(doc(firestore, 'users', user.uid)).then(userDoc => {
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.profile) {
            setCustomerInfo(prev => ({ ...prev, ...data.profile }));
          }
        }
      }).catch(e => console.error("Error fetching user profile", e));
    }
  }, [user]);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal > 50000 ? 0 : 299;
  const total = subtotal + deliveryFee;

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu & Kashmir', 'Ladakh'
  ];

  const validateAddress = () => {
    const newErrors: Partial<CustomerInfo> = {};
    if (!customerInfo.name.trim()) newErrors.name = 'Name is required';
    if (!customerInfo.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email required';
    if (!customerInfo.phone.match(/^[6-9]\d{9}$/)) newErrors.phone = 'Valid 10-digit mobile required';
    if (!customerInfo.address.trim()) newErrors.address = 'Address is required';
    if (!customerInfo.city.trim()) newErrors.city = 'City is required';
    if (!customerInfo.state) newErrors.state = 'State is required';
    if (!customerInfo.pincode.match(/^\d{6}$/)) newErrors.pincode = 'Valid 6-digit PIN required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: Partial<CustomerInfo> = {};
    if (customerInfo.paymentMethod === 'upi' && !customerInfo.upiId?.match(/^[\w.\-_]{2,256}@[a-zA-Z]{2,64}$/)) {
      newErrors.upiId = 'Valid UPI ID required (e.g., name@upi)';
    }
    if (customerInfo.paymentMethod === 'card') {
      if (!customerInfo.cardNumber?.replace(/\s/g, '').match(/^\d{16}$/)) newErrors.cardNumber = 'Valid 16-digit card number required';
      if (!customerInfo.cardExpiry?.match(/^\d{2}\/\d{2}$/)) newErrors.cardExpiry = 'Expiry in MM/YY format';
      if (!customerInfo.cardCvv?.match(/^\d{3,4}$/)) newErrors.cardCvv = 'Valid CVV required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextFromAddress = () => {
    if (validateAddress()) setStep('payment');
  };

  const handleNextFromPayment = () => {
    if (validatePayment()) setStep('review');
  };

  const handlePlaceOrder = () => {
    if (user && saveProfile) {
      setDoc(doc(firestore, 'users', user.uid), { profile: customerInfo }, { merge: true })
        .catch(e => console.error("Error saving profile", e));
    }
    onOrderComplete(customerInfo);
    setStep('success');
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
    transition: 'border-color 0.2s'
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    marginBottom: '0.4rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  };

  const errorStyle: React.CSSProperties = {
    color: '#ef4444',
    fontSize: '0.75rem',
    marginTop: '0.3rem'
  };

  const steps = ['address', 'payment', 'review', 'success'];
  const stepIndex = steps.indexOf(step);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Progress Stepper */}
        {step !== 'success' && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', marginBottom: '3rem' }}>
            {[
              { label: 'Delivery', icon: MapPin },
              { label: 'Payment', icon: CreditCard },
              { label: 'Review', icon: Package }
            ].map((s, i) => (
              <React.Fragment key={s.label}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: i < stepIndex ? 'var(--gold-gradient)' : i === stepIndex ? 'var(--gold-gradient)' : 'rgba(255,255,255,0.05)',
                    border: i > stepIndex ? '1px solid var(--border-color)' : 'none',
                    transition: 'all 0.3s'
                  }}>
                    {i < stepIndex ? (
                      <Check size={18} style={{ color: '#000' }} />
                    ) : (
                      <s.icon size={16} style={{ color: i === stepIndex ? '#000' : 'var(--text-secondary)' }} />
                    )}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: i <= stepIndex ? 'var(--gold-primary)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && (
                  <div style={{ flex: 1, height: '1px', background: i < stepIndex ? 'var(--gold-primary)' : 'var(--border-color)', margin: '0 0.5rem', marginBottom: '1.5rem', transition: 'background 0.3s' }} />
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: step === 'success' ? '1fr' : '1fr 380px', gap: '2rem', alignItems: 'start' }}>

          {/* Main Form Area */}
          <div className="glass-card animate-fade" style={{ padding: '2.5rem' }}>

            {/* ===================== STEP 1: ADDRESS ===================== */}
            {step === 'address' && (
              <>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.2rem', marginBottom: '2rem' }}>
                  <span style={{ color: 'var(--gold-primary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Step 1 of 3</span>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '400', marginTop: '0.3rem' }}>Delivery Information</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                  <div>
                    <label style={labelStyle}><User size={12} /> Full Name *</label>
                    <input id="checkout-name" style={{ ...inputStyle, borderColor: errors.name ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.name} onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })} placeholder="Your full name" />
                    {errors.name && <p style={errorStyle}>{errors.name}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}><Phone size={12} /> Mobile Number *</label>
                    <input id="checkout-phone" style={{ ...inputStyle, borderColor: errors.phone ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.phone} onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })} placeholder="10-digit mobile" maxLength={10} />
                    {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}><Mail size={12} /> Email Address *</label>
                    <input id="checkout-email" type="email" style={{ ...inputStyle, borderColor: errors.email ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.email} onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })} placeholder="you@example.com" />
                    {errors.email && <p style={errorStyle}>{errors.email}</p>}
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}><Home size={12} /> Flat / House / Building / Street *</label>
                    <input id="checkout-address" style={{ ...inputStyle, borderColor: errors.address ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.address} onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })} placeholder="Full address" />
                    {errors.address && <p style={errorStyle}>{errors.address}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}><MapPin size={12} /> City *</label>
                    <input id="checkout-city" style={{ ...inputStyle, borderColor: errors.city ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.city} onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })} placeholder="City" />
                    {errors.city && <p style={errorStyle}>{errors.city}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}><MapPin size={12} /> PIN Code *</label>
                    <input id="checkout-pincode" style={{ ...inputStyle, borderColor: errors.pincode ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.pincode} onChange={(e) => setCustomerInfo({ ...customerInfo, pincode: e.target.value })} placeholder="6-digit PIN" maxLength={6} />
                    {errors.pincode && <p style={errorStyle}>{errors.pincode}</p>}
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}><Landmark size={12} /> State *</label>
                    <select id="checkout-state" style={{ ...inputStyle, borderColor: errors.state ? '#ef4444' : 'var(--border-color)', cursor: 'pointer' }} value={customerInfo.state} onChange={(e) => setCustomerInfo({ ...customerInfo, state: e.target.value })}>
                      <option value="" style={{ background: '#111', color: '#fff' }}>Select State</option>
                      {indianStates.map(s => <option key={s} value={s} style={{ background: '#111', color: '#fff' }}>{s}</option>)}
                    </select>
                    {errors.state && <p style={errorStyle}>{errors.state}</p>}
                  </div>
                </div>

                {user && (
                  <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <input 
                      type="checkbox" 
                      id="save-profile" 
                      checked={saveProfile} 
                      onChange={(e) => setSaveProfile(e.target.checked)}
                      style={{ cursor: 'pointer', width: '18px', height: '18px', accentColor: 'var(--gold-primary)' }}
                    />
                    <label htmlFor="save-profile" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                      Save this information to my profile for faster checkout next time
                    </label>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button className="btn-outline" onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ChevronLeft size={16} /> Back to Cart
                  </button>
                  <button className="btn-gold" id="checkout-next-address" onClick={handleNextFromAddress} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    Continue to Payment <ChevronRight size={16} />
                  </button>
                </div>
              </>
            )}

            {/* ===================== STEP 2: PAYMENT ===================== */}
            {step === 'payment' && (
              <>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.2rem', marginBottom: '2rem' }}>
                  <span style={{ color: 'var(--gold-primary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Step 2 of 3</span>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '400', marginTop: '0.3rem' }}>Payment Method</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                  {[
                    { value: 'upi', label: 'UPI / Net Banking', subtitle: 'PhonePe, GPay, Paytm, BHIM', icon: <QrCode size={22} style={{ color: 'var(--gold-primary)' }} /> },
                    { value: 'card', label: 'Credit / Debit Card', subtitle: 'Visa, Mastercard, RuPay', icon: <CreditCard size={22} style={{ color: 'var(--gold-primary)' }} /> },
                    { value: 'cod', label: 'Cash on Delivery', subtitle: 'Pay when it arrives at your door', icon: <Truck size={22} style={{ color: 'var(--gold-primary)' }} /> }
                  ].map(method => (
                    <div
                      key={method.value}
                      onClick={() => setCustomerInfo({ ...customerInfo, paymentMethod: method.value as any })}
                      style={{
                        border: customerInfo.paymentMethod === method.value ? '1px solid var(--gold-primary)' : '1px solid var(--border-color)',
                        borderRadius: '10px',
                        padding: '1.2rem 1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        cursor: 'pointer',
                        background: customerInfo.paymentMethod === method.value ? 'rgba(212, 175, 55, 0.06)' : 'transparent',
                        transition: 'all 0.2s'
                      }}
                    >
                      <div style={{
                        width: '20px', height: '20px', borderRadius: '50%',
                        border: '2px solid',
                        borderColor: customerInfo.paymentMethod === method.value ? 'var(--gold-primary)' : 'var(--border-color)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                      }}>
                        {customerInfo.paymentMethod === method.value && (
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--gold-primary)' }} />
                        )}
                      </div>
                      {method.icon}
                      <div>
                        <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{method.label}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{method.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Conditional Payment Fields */}
                {customerInfo.paymentMethod === 'upi' && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}><QrCode size={12} /> UPI ID *</label>
                    <input id="checkout-upi" style={{ ...inputStyle, borderColor: errors.upiId ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.upiId} onChange={(e) => setCustomerInfo({ ...customerInfo, upiId: e.target.value })} placeholder="yourname@upi" />
                    {errors.upiId && <p style={errorStyle}>{errors.upiId}</p>}
                  </div>
                )}

                {customerInfo.paymentMethod === 'card' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', marginBottom: '1.5rem' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={labelStyle}><CreditCard size={12} /> Card Number *</label>
                      <input id="checkout-card-num" style={{ ...inputStyle, borderColor: errors.cardNumber ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.cardNumber} onChange={(e) => setCustomerInfo({ ...customerInfo, cardNumber: e.target.value })} placeholder="1234 5678 9012 3456" maxLength={19} />
                      {errors.cardNumber && <p style={errorStyle}>{errors.cardNumber}</p>}
                    </div>
                    <div>
                      <label style={labelStyle}>Expiry *</label>
                      <input id="checkout-expiry" style={{ ...inputStyle, borderColor: errors.cardExpiry ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.cardExpiry} onChange={(e) => setCustomerInfo({ ...customerInfo, cardExpiry: e.target.value })} placeholder="MM/YY" maxLength={5} />
                      {errors.cardExpiry && <p style={errorStyle}>{errors.cardExpiry}</p>}
                    </div>
                    <div>
                      <label style={labelStyle}>CVV *</label>
                      <input id="checkout-cvv" type="password" style={{ ...inputStyle, borderColor: errors.cardCvv ? '#ef4444' : 'var(--border-color)' }} value={customerInfo.cardCvv} onChange={(e) => setCustomerInfo({ ...customerInfo, cardCvv: e.target.value })} placeholder="CVV" maxLength={4} />
                      {errors.cardCvv && <p style={errorStyle}>{errors.cardCvv}</p>}
                    </div>
                  </div>
                )}

                {customerInfo.paymentMethod === 'cod' && (
                  <div style={{ background: 'rgba(212, 175, 55, 0.08)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1rem 1.2rem', marginBottom: '1.5rem' }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      💰 Cash on Delivery is available for all orders. Please keep exact change ready at the time of delivery.
                    </p>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button className="btn-outline" onClick={() => setStep('address')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ChevronLeft size={16} /> Back
                  </button>
                  <button className="btn-gold" id="checkout-next-payment" onClick={handleNextFromPayment} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    Review Order <ChevronRight size={16} />
                  </button>
                </div>
              </>
            )}

            {/* ===================== STEP 3: REVIEW ===================== */}
            {step === 'review' && (
              <>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.2rem', marginBottom: '2rem' }}>
                  <span style={{ color: 'var(--gold-primary)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Step 3 of 3</span>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '400', marginTop: '0.3rem' }}>Review & Confirm</h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Delivery Summary */}
                  <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)' }}><MapPin size={15} /> Delivery Address</h4>
                      <button onClick={() => setStep('address')} style={{ background: 'transparent', border: 'none', color: 'var(--gold-primary)', cursor: 'pointer', fontSize: '0.8rem' }}>Edit</button>
                    </div>
                    <p style={{ fontWeight: 600 }}>{customerInfo.name} &nbsp; {customerInfo.phone}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
                      {customerInfo.address}, {customerInfo.city}, {customerInfo.state} – {customerInfo.pincode}
                    </p>
                  </div>

                  {/* Payment Summary */}
                  <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                      <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)' }}><CreditCard size={15} /> Payment</h4>
                      <button onClick={() => setStep('payment')} style={{ background: 'transparent', border: 'none', color: 'var(--gold-primary)', cursor: 'pointer', fontSize: '0.8rem' }}>Edit</button>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {customerInfo.paymentMethod === 'upi' && `UPI: ${customerInfo.upiId}`}
                      {customerInfo.paymentMethod === 'card' && `Card: •••• ${customerInfo.cardNumber?.slice(-4)}`}
                      {customerInfo.paymentMethod === 'cod' && 'Cash on Delivery'}
                    </p>
                  </div>

                  {/* Items */}
                  <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1.2rem' }}>
                    <h4 style={{ color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Package size={15} /> Order Items ({cart.length})</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {cart.map(item => (
                        <div key={item.product.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <img src={item.product.image} alt={item.product.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                          <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.product.name}</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.product.material} • Qty: {item.quantity}</p>
                          </div>
                          <p style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button className="btn-outline" onClick={() => setStep('payment')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ChevronLeft size={16} /> Back
                  </button>
                  <button className="btn-gold" id="checkout-place-order" onClick={handlePlaceOrder} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1rem' }}>
                    <Check size={18} /> Place Order
                  </button>
                </div>
              </>
            )}

            {/* ===================== STEP 4: SUCCESS ===================== */}
            {step === 'success' && (
              <div style={{ textAlign: 'center', padding: '4rem 2rem' }} className="animate-fade">
                <div style={{
                  width: '80px', height: '80px', borderRadius: '50%',
                  background: 'var(--gold-gradient)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 2rem'
                }}>
                  <Check size={36} style={{ color: '#000' }} />
                </div>
                <h2 style={{ fontSize: '2.2rem', fontWeight: '400', marginBottom: '1rem' }}>Order Placed!</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '0.5rem' }}>
                  Thank you, <strong style={{ color: '#fff' }}>{customerInfo.name}</strong>. Your jewelry is on its way.
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
                  A confirmation has been sent to <strong style={{ color: 'var(--gold-primary)' }}>{customerInfo.email}</strong>
                </p>

                <div style={{ background: 'rgba(212, 175, 55, 0.06)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem', maxWidth: '420px', margin: '0 auto 2.5rem', textAlign: 'left' }}>
                  <h4 style={{ color: 'var(--gold-primary)', marginBottom: '1rem', textAlign: 'center' }}>Delivery Details</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Estimate Delivery</span>
                      <span style={{ fontWeight: 600, color: 'var(--gold-primary)' }}>5–7 Business Days</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Amount Paid</span>
                      <span style={{ fontWeight: 600 }}>₹{total.toLocaleString('en-IN')}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Payment Mode</span>
                      <span style={{ fontWeight: 600 }}>
                        {customerInfo.paymentMethod === 'upi' && 'UPI'}
                        {customerInfo.paymentMethod === 'card' && 'Card'}
                        {customerInfo.paymentMethod === 'cod' && 'Cash on Delivery'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Ship To</span>
                      <span style={{ fontWeight: 600 }}>{customerInfo.city}, {customerInfo.state}</span>
                    </div>
                  </div>
                </div>

                <button id="checkout-continue-shopping" className="btn-gold" onClick={() => navigate('/')} style={{ padding: '0.9rem 2.5rem', fontSize: '0.95rem' }}>
                  Continue Shopping
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar (only on address, payment, review steps) */}
          {step !== 'success' && (
            <div>
              <div className="glass-card" style={{ padding: '1.8rem', position: 'sticky', top: '100px' }}>
                <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem', marginBottom: '1.2rem', fontSize: '1.1rem' }}>
                  Order Summary
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.2rem' }}>
                  {cart.map(item => (
                    <div key={item.product.id} style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                      <div style={{ position: 'relative' }}>
                        <img src={item.product.image} alt={item.product.name} style={{ width: '52px', height: '52px', objectFit: 'cover', borderRadius: '6px' }} />
                        <span style={{
                          position: 'absolute', top: '-6px', right: '-6px',
                          background: 'var(--gold-primary)', color: '#000',
                          borderRadius: '50%', width: '18px', height: '18px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.65rem', fontWeight: 'bold'
                        }}>{item.quantity}</span>
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.product.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.product.material}</p>
                      </div>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Delivery</span>
                    <span style={{ color: deliveryFee === 0 ? '#22c55e' : undefined }}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                  {deliveryFee === 0 && (
                    <div style={{ background: 'rgba(34, 197, 94, 0.08)', borderRadius: '6px', padding: '0.5rem 0.8rem', fontSize: '0.75rem', color: '#22c55e' }}>
                      🎉 You qualify for FREE delivery!
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 'bold', borderTop: '1px solid var(--border-color)', paddingTop: '0.8rem', marginTop: '0.4rem' }}>
                    <span>Total</span>
                    <span style={{ color: 'var(--gold-primary)' }}>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
