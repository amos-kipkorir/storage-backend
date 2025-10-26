// src/components/StorageUnits.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const StorageUnits = ({ units, loading, onRefresh }) => {
  const navigate = useNavigate();
  if (loading) {
    return (
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.title}>Available Storage Units</h2>
          <div style={styles.loading}>Loading units...</div>
        </div>
      </section>
    );
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Available Storage Units</h2>
        
        <div style={styles.unitsGrid}>
          {units && units.length > 0 ? units.map((unit) => (
            <div key={unit.unit_id} style={styles.unitCard}>
              <h3 style={styles.unitTitle}>Unit {unit.unit_number}</h3>
              <div style={styles.unitDetails}>
                <p style={styles.detail}>Site: {unit.site}</p>
                <p style={styles.detail}>Monthly Rate: ${unit.monthly_rate}</p>
                <p style={styles.detail}>
                  Status: 
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: unit.status === 'available' ? '#dcfce7' : 
                                   unit.status === 'occupied' ? '#fecaca' : '#fef3c7',
                    color: unit.status === 'available' ? '#166534' : 
                           unit.status === 'occupied' ? '#dc2626' : '#d97706'
                  }}>
                    {unit.status}
                  </span>
                </p>
                {unit.location && <p style={styles.detail}>Location: {unit.location}</p>}
              </div>
              
              {unit.features && unit.features.length > 0 && (
                <div style={styles.featuresSection}>
                  <h4 style={styles.featuresTitle}>Features:</h4>
                  <div style={styles.featuresList}>
                    {unit.features.map((feature, index) => (
                      <span key={index} style={styles.featureBadge}>
                        {feature.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {unit.status === 'available' && (
                <button 
                  style={styles.bookButton}
                  onClick={() => navigate(`/book/${unit.unit_id}`)}
                >
                  Book This Unit
                </button>
              )}
            </div>
          )) : (
            <div style={styles.noUnits}>
              <p style={styles.noUnitsText}>No storage units available at the moment.</p>
              <button style={styles.refreshButton} onClick={onRefresh}>
                Refresh
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '4rem 0',
    backgroundColor: '#f8fafc',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#1e293b',
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.1rem',
    color: '#64748b',
  },
  unitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  unitCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    padding: '1.5rem',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  unitTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  unitDetails: {
    marginBottom: '1rem',
  },
  detail: {
    margin: '0.5rem 0',
    color: '#64748b',
    fontSize: '0.9rem',
  },
  statusBadge: {
    marginLeft: '0.5rem',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500',
  },
  featuresSection: {
    marginBottom: '1rem',
  },
  featuresTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#1e293b',
  },
  featuresList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  featureBadge: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
  },
  bookButton: {
    width: '100%',
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.75rem 1rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  noUnits: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    padding: '2rem',
  },
  noUnitsText: {
    color: '#64748b',
    fontSize: '1.1rem',
    marginBottom: '1rem',
  },
  refreshButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
};

export default StorageUnits;