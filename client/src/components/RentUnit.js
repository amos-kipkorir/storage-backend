import React from 'react';
import { Link } from 'react-router-dom';

const RentUnit = ({ units, loading }) => {
  const availableUnits = units.filter(unit => unit.status === 'available');

  if (loading) {
    return <div style={styles.loading}>Loading available units...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Rent A Storage Unit</h1>
      <p style={styles.subtitle}>
        Choose from {availableUnits.length} available storage units
      </p>
      
      {availableUnits.length === 0 ? (
        <div style={styles.noUnits}>
          <p>No units available at the moment. Please check back later.</p>
        </div>
      ) : (
        <div style={styles.unitsGrid}>
          {availableUnits.map(unit => (
            <div key={unit.unit_id} style={styles.unitCard}>
              <div style={styles.unitHeader}>
                <h3 style={styles.unitNumber}>{unit.unit_number}</h3>
                <span style={styles.availableBadge}>Available</span>
              </div>
              
              <div style={styles.unitDetails}>
                <p><strong>Site:</strong> {unit.site}</p>
                <p><strong>Location:</strong> {unit.location}</p>
                <p><strong>Monthly Rate:</strong> 
                  <span style={styles.price}>${unit.monthly_rate}</span>
                </p>
              </div>
              
              {unit.features && unit.features.length > 0 && (
                <div style={styles.features}>
                  <strong>Features:</strong>
                  <div style={styles.featureTags}>
                    {unit.features.map(feature => (
                      <span key={feature.feature_id} style={styles.featureTag}>
                        {feature.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <Link 
                to={`/book/${unit.unit_id}`}
                style={styles.rentButton}
              >
                Rent This Unit
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '4rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '1rem',
    color: '#2D3748',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: '1.125rem',
    color: '#4A5568',
    marginBottom: '3rem',
  },
  unitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2rem',
  },
  unitCard: {
    border: '1px solid #E2E8F0',
    borderRadius: '12px',
    padding: '2rem',
    backgroundColor: 'white',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  unitHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  unitNumber: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#2D3748',
    margin: 0,
  },
  availableBadge: {
    backgroundColor: '#D4EDDA',
    color: '#155724',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  unitDetails: {
    marginBottom: '1.5rem',
    lineHeight: 1.6,
  },
  price: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#F59E0B',
    marginLeft: '0.5rem',
  },
  features: {
    marginBottom: '2rem',
  },
  featureTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginTop: '0.5rem',
  },
  featureTag: {
    backgroundColor: '#E0E7FF',
    color: '#3730A3',
    padding: '0.25rem 0.5rem',
    borderRadius: '12px',
    fontSize: '0.75rem',
  },
  rentButton: {
    display: 'block',
    width: '100%',
    backgroundColor: '#F59E0B',
    color: 'white',
    padding: '1rem',
    borderRadius: '8px',
    textAlign: 'center',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    transition: 'background-color 0.2s',
  },
  noUnits: {
    textAlign: 'center',
    padding: '3rem',
    color: '#4A5568',
    fontSize: '1.125rem',
  },
  loading: {
    textAlign: 'center',
    padding: '4rem',
    fontSize: '1.2rem',
    color: '#4A5568',
  },
};

export default RentUnit;