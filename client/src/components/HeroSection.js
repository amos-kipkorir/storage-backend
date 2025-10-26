// src/components/HeroSection.js
import React from 'react';

const HeroSection = () => {
  return (
    <div style={styles.hero}>
      <div style={styles.leftSide}>
        <h1 style={styles.heroTitle}>
          From Doorstep To Storage — <span style={styles.accent}>Seamlessly</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Our Smart Quote System Instantly Calculates Transport Costs And Storage Size Once You Enter Your Pickup Location — No Calls, No Guesswork, Just Instant Pricing.
        </p>
        <div style={styles.heroButtons}>
          <button style={styles.primaryButton}>
            Rent A Unit
          </button>
          <button style={styles.secondaryButton}>
            Book Transport
          </button>
        </div>
      </div>

      <div style={styles.rightSide}>
        <div style={styles.imageContainer}>
          <div style={styles.placeholderImage}>
            <span style={styles.placeholderText}>Storage Worker Image</span>
          </div>
          
          <div style={{...styles.badge, ...styles.badgeTopRight}}>
            <span style={styles.badgeIcon}>🛡️</span>
            <span style={styles.badgeText}>24/7 Security</span>
          </div>
          
          <div style={{...styles.badge, ...styles.badgeRightMiddle}}>
            <span style={styles.badgeIcon}>🔒</span>
            <span style={styles.badgeText}>Insured Storage</span>
          </div>
          
          <div style={{...styles.badge, ...styles.badgeBottomLeft}}>
            <span style={styles.badgeIcon}>⚡</span>
            <span style={styles.badgeText}>Fast Response</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  hero: {
    background: '#F5F5F0',
    padding: '4rem 2rem',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6rem',
    width: '100%',
    boxSizing: 'border-box',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  leftSide: {
    flex: 1,
    maxWidth: '600px',
    paddingRight: '2rem',
  },
  heroTitle: {
    fontSize: '4rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
    lineHeight: 1.1,
    color: '#2D3748',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
  accent: {
    color: '#F59E0B',
    fontWeight: 'bold',
  },
  heroSubtitle: {
    fontSize: '1.25rem',
    marginBottom: '3rem',
    lineHeight: 1.6,
    color: '#4A5568',
    maxWidth: '500px',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  primaryButton: {
    background: '#F59E0B',
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '5px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    minWidth: '150px',
  },
  secondaryButton: {
    background: 'white',
    color: 'black',
    border: '2px solid black',
    padding: '1rem 2rem',
    borderRadius: '5px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    minWidth: '150px',
  },
  rightSide: {
    flex: 1,
    position: 'relative',
  },
  imageContainer: {
    position: 'relative',
  },
  placeholderImage: {
    width: '420px',
    height: '500px',
    backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    border: '1px solid #FB8B27',
    borderRadius: '12px',
    filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: '#6b7280',
    fontSize: '1.125rem',
    fontWeight: '500',
  },
  badge: {
    position: 'absolute',
    background: 'white',
    border: '2px solid #F59E0B',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'transform 0.2s ease',
  },
  badgeTopRight: {
    top: '-20px',
    right: '20px',
  },
  badgeRightMiddle: {
    right: '-30px',
    top: '60%',
    transform: 'translateY(-50%)',
  },
  badgeBottomLeft: {
    bottom: '-20px',
    left: '20px',
  },
  badgeIcon: {
    fontSize: '1rem',
  },
  badgeText: {
    color: '#333',
  }
};

export default HeroSection;