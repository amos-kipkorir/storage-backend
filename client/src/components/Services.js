import React from 'react';

const Services = () => {
  return (
    <div style={styles.container}>
      {/* Services Header */}
      <div style={styles.header}>
        <div style={styles.badge}>Our Services</div>
        <h1 style={styles.title}>Everything You Need, All in One Place</h1>
        <p style={styles.subtitle}>
          Our comprehensive platform offers a complete storage management experience with 
          cutting-edge technology and user-friendly features
        </p>
      </div>

      {/* Services Grid */}
      <div style={styles.servicesGrid}>
        <div style={styles.serviceCard}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>🏢</div>
          </div>
          <h3 style={styles.serviceTitle}>Storage Unit Visualization</h3>
          <p style={styles.serviceDescription}>
            View our facility's visual layout with color-coded units 
            showing real-time availability. Easily identify and 
            select your perfect storage space.
          </p>
        </div>

        <div style={styles.serviceCard}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>📅</div>
          </div>
          <h3 style={styles.serviceTitle}>Online Booking System</h3>
          <p style={styles.serviceDescription}>
            Reserve your storage unit online in minutes. Select 
            your preferred unit, specify duration, and secure 
            your space instantly.
          </p>
        </div>

        <div style={styles.serviceCard}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>✅</div>
          </div>
          <h3 style={styles.serviceTitle}>Secure Payment Integration</h3>
          <p style={styles.serviceDescription}>
            Pay with confidence using multiple payment 
            methods including cards, mobile money, and 
            PayPal. All transactions are encrypted and secure.
          </p>
        </div>

        <div style={styles.serviceCard}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>🚚</div>
          </div>
          <h3 style={styles.serviceTitle}>Transportation Scheduling</h3>
          <p style={styles.serviceDescription}>
            Schedule pickup and delivery services directly 
            through our platform. We handle the logistics, 
            you enjoy the convenience.
          </p>
        </div>

        <div style={styles.serviceCard}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>👤</div>
          </div>
          <h3 style={styles.serviceTitle}>User & Admin Management</h3>
          <p style={styles.serviceDescription}>
            Manage all your bookings and payments 
            through your personal account. Track your 
            storage units and access history anytime.
          </p>
        </div>

        <div style={styles.serviceCard}>
          <div style={styles.iconContainer}>
            <div style={styles.icon}>⏰</div>
          </div>
          <h3 style={styles.serviceTitle}>Real-Time Availability</h3>
          <p style={styles.serviceDescription}>
            Our system automatically updates unit status 
            in real-time, ensuring you always have 
            accurate availability information at your fingertips.
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#1A202C',
    color: 'white',
    minHeight: '100vh',
    padding: '5rem 2rem',
  },
  header: {
    textAlign: 'center',
    maxWidth: '800px',
    margin: '0 auto 5rem auto',
  },
  badge: {
    backgroundColor: '#F59E0B',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    display: 'inline-block',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: '1.25rem',
    lineHeight: 1.6,
    color: '#A0AEC0',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  serviceCard: {
    backgroundColor: '#2D3748',
    padding: '2.5rem',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    border: '1px solid #4A5568',
  },
  iconContainer: {
    marginBottom: '2rem',
  },
  icon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  serviceTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    color: 'white',
  },
  serviceDescription: {
    fontSize: '1rem',
    lineHeight: 1.6,
    color: '#A0AEC0',
  },
  '@media (max-width: 768px)': {
    title: {
      fontSize: '2rem',
    },
    servicesGrid: {
      gridTemplateColumns: '1fr',
    },
  },
};

export default Services;