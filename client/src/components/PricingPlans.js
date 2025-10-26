import React from 'react';

const PricingPlans = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Choose the plan that fits your move</h2>
        
        <div style={styles.plansGrid}>
          <div style={styles.planCard}>
            <div style={styles.planHeader}>
              <h3 style={styles.planTitle}>Basic move</h3>
              <p style={styles.planDescription}>
                Perfect for short-distance relocations within the same city.
              </p>
              <div style={styles.price}>
                <span style={styles.currency}>$</span>
                <span style={styles.amount}>199</span>
              </div>
              <button style={styles.selectButton}>Get started</button>
            </div>
            
            <div style={styles.features}>
              <h4 style={styles.featuresTitle}>What's included</h4>
              <ul style={styles.featuresList}>
                <li>✓ Local transportation (within city)</li>
                <li>✓ 2 Movers + Truck</li>
                <li>✓ Basic loading/unloading</li>
                <li>✓ Up to 4 hours of service</li>
                <li>✓ Furniture loading & unloading</li>
                <li>✓ Up to 3 floors apartment included</li>
              </ul>
            </div>
          </div>

          <div style={{...styles.planCard, ...styles.popularPlan}}>
            <div style={styles.popularBadge}>Most Popular</div>
            <div style={styles.planHeader}>
              <h3 style={styles.planTitle}>Full Service move</h3>
              <p style={styles.planDescription}>
                Ideal for keeping in cross-state moves with added value.
              </p>
              <div style={styles.price}>
                <span style={styles.currency}>$</span>
                <span style={styles.amount}>499</span>
              </div>
              <button style={styles.selectButtonOrange}>Get started</button>
            </div>
            
            <div style={styles.features}>
              <h4 style={styles.featuresTitle}>What's included</h4>
              <ul style={styles.featuresList}>
                <li>✓ Long-distance moves</li>
                <li>✓ Professional packing & unpacking</li>
                <li>✓ Furniture assembly & disassembly</li>
                <li>✓ Storage solutions</li>
                <li>✓ Bubble wraps + Moving tools</li>
                <li>✓ Furniture assembly & disassembly</li>
                <li>✓ Up to 8 hours of service</li>
                <li>✓ Flexible scheduling</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={styles.customQuote}>
          <h3 style={styles.customTitle}>Need a custom quote?</h3>
          <p style={styles.customDescription}>
            Contact us for a personalized moving solution tailored to your specific needs.
          </p>
          <button style={styles.customButton}>Request custom quote</button>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '5rem 2rem',
    backgroundColor: '#FFFFFF',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '3rem',
    color: '#2D3748',
    textAlign: 'center',
  },
  plansGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem',
  },
  planCard: {
    backgroundColor: 'white',
    border: '1px solid #E2E8F0',
    borderRadius: '12px',
    padding: '2rem',
    position: 'relative',
  },
  popularPlan: {
    backgroundColor: '#FEF3C7',
    border: '2px solid #F59E0B',
  },
  popularBadge: {
    position: 'absolute',
    top: '-12px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#F59E0B',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  planHeader: {
    marginBottom: '2rem',
  },
  planTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    color: '#2D3748',
  },
  planDescription: {
    color: '#4A5568',
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  },
  price: {
    display: 'flex',
    alignItems: 'baseline',
    marginBottom: '1.5rem',
  },
  currency: {
    fontSize: '1.5rem',
    color: '#4A5568',
  },
  amount: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#2D3748',
  },
  selectButton: {
    width: '100%',
    backgroundColor: 'transparent',
    border: '2px solid #2D3748',
    color: '#2D3748',
    padding: '0.75rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  selectButtonOrange: {
    width: '100%',
    backgroundColor: '#F59E0B',
    border: 'none',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  features: {
    borderTop: '1px solid #E2E8F0',
    paddingTop: '1.5rem',
  },
  featuresTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#2D3748',
  },
  featuresList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  customQuote: {
    textAlign: 'center',
    padding: '3rem 2rem',
    backgroundColor: '#F8F9FA',
    borderRadius: '12px',
  },
  customTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#2D3748',
  },
  customDescription: {
    color: '#4A5568',
    marginBottom: '1.5rem',
  },
  customButton: {
    backgroundColor: '#2D3748',
    color: 'white',
    border: 'none',
    padding: '0.75rem 2rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
  },
};

export default PricingPlans;