import React from 'react';
import type { Product } from '../db';
import { Filter, Star, ZoomIn } from 'lucide-react';

interface EarringShowcaseProps {
  products: Product[];
  addToCart: (product: Product) => void;
}

export const EarringShowcase: React.FC<EarringShowcaseProps> = ({ products, addToCart }) => {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [selectedMaterial, setSelectedMaterial] = React.useState<string>('All');
  const [priceRange, setPriceRange] = React.useState<number>(200000);
  const [hoveredProduct, setHoveredProduct] = React.useState<string | null>(null);
  const [zoomProduct, setZoomProduct] = React.useState<Product | null>(null);

  const categories = ['All', 'Studs', 'Hoops', 'Drops', 'Chandeliers', 'Climbers'];
  const materials = ['All', 'Gold Plated', 'Silver Plated', 'Rose Gold Plated', 'Oxidized Silver'];

  const filteredProducts = products.filter(p => {
    const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchMaterial = selectedMaterial === 'All' || p.material === selectedMaterial;
    const matchPrice = p.price <= priceRange;
    return matchCategory && matchMaterial && matchPrice;
  });

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Editorial Hero Intro */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }} className="animate-fade">
        <span style={{ color: 'var(--gold-primary)', letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 600 }}>Luxury Earring Collection</span>
        <h2 style={{ fontSize: '3rem', marginTop: '0.5rem', marginBottom: '1rem', fontWeight: '400' }}>Timeless Craftsmanship, Modern Grace</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '0.95rem', lineHeight: '1.6' }}>
          Explore our exclusive catalog of handcrafted studs, delicate climbers, and dramatic chandeliers designed to capture light and elegance.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '3rem', alignItems: 'start' }}>
        {/* Sidebar Filters */}
        <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', position: 'sticky', top: '100px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem' }}>
            <Filter size={18} style={{ color: 'var(--gold-primary)' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Filter Collection</h3>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.8rem', color: 'var(--gold-primary)' }}>Category</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    color: selectedCategory === cat ? 'var(--gold-primary)' : 'var(--text-secondary)',
                    fontWeight: selectedCategory === cat ? '600' : '400',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {selectedCategory === cat && <span style={{ width: '4px', height: '4px', background: 'var(--gold-primary)', borderRadius: '50%' }} />}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div>
            <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.8rem', color: 'var(--gold-primary)' }}>Material</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {materials.map(mat => (
                <button
                  key={mat}
                  onClick={() => setSelectedMaterial(mat)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    color: selectedMaterial === mat ? 'var(--gold-primary)' : 'var(--text-secondary)',
                    fontWeight: selectedMaterial === mat ? '600' : '400',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {selectedMaterial === mat && <span style={{ width: '4px', height: '4px', background: 'var(--gold-primary)', borderRadius: '50%' }} />}
                  {mat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
              <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-primary)' }}>Max Price</h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', fontWeight: 'bold' }}>₹{priceRange.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="200000"
              step="5000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: 'var(--gold-primary)',
                cursor: 'pointer'
              }}
            />
          </div>
        </div>

        {/* Product Grid */}
        <div>
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '5rem 0' }}>
              <p style={{ color: 'var(--text-secondary)' }}>No premium earrings match the selected filter criteria.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="glass-card animate-fade"
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                  style={{
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative'
                  }}
                >
                  {/* Badge & Image */}
                  <div style={{ position: 'relative', height: '320px', overflow: 'hidden', background: '#1c1c1c' }}>
                    {product.isFeatured && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'var(--gold-gradient)',
                        color: '#000',
                        fontSize: '0.65rem',
                        fontWeight: 'bold',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '3px',
                        zIndex: 10,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.2rem'
                      }}>
                        <Star size={10} fill="#000" />
                        Featured
                      </div>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
                        transform: hoveredProduct === product.id ? 'scale(1.1)' : 'scale(1)'
                      }}
                    />
                    {hoveredProduct === product.id && (
                      <button
                        onClick={() => setZoomProduct(product)}
                        style={{
                          position: 'absolute',
                          bottom: '12px',
                          right: '12px',
                          background: 'rgba(0,0,0,0.7)',
                          border: 'none',
                          borderRadius: '50%',
                          width: '36px',
                          height: '36px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--gold-primary)',
                          cursor: 'pointer',
                          zIndex: 10
                        }}
                      >
                        <ZoomIn size={18} />
                      </button>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ padding: '1.2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {product.material} • {product.category}
                      </span>
                      <span style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem', fontWeight: 'normal' }}>{product.name}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1.2rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '2.4rem' }}>
                      {product.description}
                    </p>

                    <button
                      className="btn-gold"
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      style={{ marginTop: 'auto', width: '100%', padding: '0.6rem' }}
                    >
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Collection'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Zoom Detail Modal */}
      {zoomProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 500,
          padding: '2rem'
        }} onClick={() => setZoomProduct(null)}>
          <div className="glass-card animate-fade" style={{
            maxWidth: '900px',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            overflow: 'hidden',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)'
          }} onClick={(e) => e.stopPropagation()}>
            <img src={zoomProduct.image} alt={zoomProduct.name} style={{ width: '100%', height: '100%', maxHeight: '500px', objectFit: 'cover' }} />
            <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ color: 'var(--gold-primary)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.15em', display: 'block', marginBottom: '0.5rem' }}>{zoomProduct.material} | {zoomProduct.gemstone} Gemstone</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{zoomProduct.name}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>{zoomProduct.description}</p>
              <div style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Exclusive Price</span>
                <span style={{ fontSize: '1.5rem', color: 'var(--gold-primary)', fontWeight: 'bold' }}>₹{zoomProduct.price.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-gold" style={{ flex: 1 }} onClick={() => { addToCart(zoomProduct); setZoomProduct(null); }}>Add to Bag</button>
                <button className="btn-outline" onClick={() => setZoomProduct(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
