import React from 'react';

const HowItWorks = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>
          How Our <span style={styles.accent}>Logistics</span> Work
        </h2>
        <p style={styles.subtitle}>
          We'll come, storage and transport anything from your doorstep to our
          warehouse. Here's how we offer world-class service.
        </p>
        
        <div style={styles.stepsGrid}>
          <div style={styles.step}>
            <div style={styles.stepImage}>
              <img src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=300&h=200&fit=crop" alt="Pick Up" style={styles.image} />
            </div>
            <div style={styles.stepContent}>
              <div style={styles.stepIcon}>📦</div>
              <h3 style={styles.stepTitle}>Pick Up</h3>
              <p style={styles.stepDescription}>
                We pick up your belongings, transport to a convenient store, and
                confirm your new booking.
              </p>
            </div>
          </div>

          <div style={styles.step}>
            <div style={styles.stepImage}>
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop" alt="Transport" style={styles.image} />
            </div>
            <div style={styles.stepContent}>
              <div style={styles.stepIcon}>🚚</div>
              <h3 style={styles.stepTitle}>Transport</h3>
              <p style={styles.stepDescription}>
                We pick up from your location, deliver to convenient store, and
                confirm your new booking.
              </p>
            </div>
          </div>

          <div style={styles.step}>
            <div style={styles.stepImage}>
              <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300&h=200&fit=crop" alt="Store" style={styles.image} />
            </div>
            <div style={styles.stepContent}>
              <div style={styles.stepIcon}>🏢</div>
              <h3 style={styles.stepTitle}>Store</h3>
              <p style={styles.stepDescription}>
                Enjoy our pickup location, select a convenient store, and
                confirm your new booking.
              </p>
            </div>
          </div>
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
    textAlign: 'center',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#2D3748',
  },
  accent: {
    color: '#F59E0B',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#4A5568',
    marginBottom: '3rem',
    maxWidth: '600px',
    margin: '0 auto 3rem auto',
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },
  step: {
    textAlign: 'center',
  },
  stepImage: {
    marginBottom: '1.5rem',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  stepContent: {
    padding: '1rem',
  },
  stepIcon: {
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  stepTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#2D3748',
  },
  stepDescription: {
    color: '#4A5568',
    lineHeight: 1.6,
  },
};

export default HowItWorks;