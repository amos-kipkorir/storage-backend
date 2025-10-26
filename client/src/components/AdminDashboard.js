import React, { useState, useEffect } from 'react';

const AdminDashboard = ({ onLogout }) => {
  const [units, setUnits] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [features, setFeatures] = useState([]);
  const [activeTab, setActiveTab] = useState('units');
  const [loading, setLoading] = useState(true);
  const [editingUnit, setEditingUnit] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    unit_number: '',
    site: '',
    monthly_rate: '',
    status: 'available',
    location: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const headers = {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      };

      const [unitsRes, bookingsRes, featuresRes] = await Promise.all([
        fetch('/api/units', { headers }),
        fetch('/api/bookings', { headers }),
        fetch('/api/features', { headers })
      ]);

      const unitsData = await unitsRes.json();
      const bookingsData = await bookingsRes.json();
      const featuresData = await featuresRes.json();

      setUnits(unitsData);
      setBookings(bookingsData);
      setFeatures(featuresData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    onLogout();
  };

  const deleteUnit = async (unitId) => {
    if (!window.confirm('Are you sure you want to delete this unit?')) return;

    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`/api/units/${unitId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Error deleting unit:', error);
    }
  };

  const updateUnit = async (unitId, data) => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch(`/api/units/${unitId}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        fetchData();
        setEditingUnit(null);
      }
    } catch (error) {
      console.error('Error updating unit:', error);
    }
  };

  const createUnit = async (data) => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await fetch('/api/admin/units', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        fetchData();
        setShowCreateForm(false);
        setFormData({
          unit_number: '',
          site: '',
          monthly_rate: '',
          status: 'available',
          location: ''
        });
      }
    } catch (error) {
      console.error('Error creating unit:', error);
    }
  };

  const handleEdit = (unit) => {
    setEditingUnit(unit.unit_id);
    setFormData({
      unit_number: unit.unit_number,
      site: unit.site,
      monthly_rate: unit.monthly_rate,
      status: unit.status,
      location: unit.location
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUnit) {
      updateUnit(editingUnit, formData);
    } else {
      createUnit(formData);
    }
  };

  const handleCancel = () => {
    setEditingUnit(null);
    setShowCreateForm(false);
    setFormData({
      unit_number: '',
      site: '',
      monthly_rate: '',
      status: 'available',
      location: ''
    });
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      <div style={styles.tabs}>
        <button
          onClick={() => setActiveTab('units')}
          style={{...styles.tab, ...(activeTab === 'units' ? styles.activeTab : {})}}
        >
          Storage Units ({units.length})
        </button>
        <button
          onClick={() => setActiveTab('bookings')}
          style={{...styles.tab, ...(activeTab === 'bookings' ? styles.activeTab : {})}}
        >
          Bookings ({bookings.length})
        </button>
        <button
          onClick={() => setActiveTab('features')}
          style={{...styles.tab, ...(activeTab === 'features' ? styles.activeTab : {})}}
        >
          Features ({features.length})
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === 'units' && (
          <div>
            <div style={styles.sectionHeader}>
              <h2>Storage Units</h2>
              <button
                onClick={() => setShowCreateForm(true)}
                style={styles.createButton}
              >
                Add New Unit
              </button>
            </div>
            
            {(showCreateForm || editingUnit) && (
              <form onSubmit={handleSubmit} style={styles.form}>
                <h3>{editingUnit ? 'Edit Unit' : 'Create New Unit'}</h3>
                <div style={styles.formGrid}>
                  <input
                    type="text"
                    placeholder="Unit Number"
                    value={formData.unit_number}
                    onChange={(e) => setFormData({...formData, unit_number: e.target.value})}
                    style={styles.input}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Site"
                    value={formData.site}
                    onChange={(e) => setFormData({...formData, site: e.target.value})}
                    style={styles.input}
                    required
                  />
                  <input
                    type="number"
                    placeholder="Monthly Rate"
                    value={formData.monthly_rate}
                    onChange={(e) => setFormData({...formData, monthly_rate: e.target.value})}
                    style={styles.input}
                    step="0.01"
                    required
                  />
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    style={styles.input}
                  >
                    <option value="available">Available</option>
                    <option value="booked">Booked</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formButtons}>
                  <button type="submit" style={styles.saveButton}>
                    {editingUnit ? 'Update' : 'Create'}
                  </button>
                  <button type="button" onClick={handleCancel} style={styles.cancelButton}>
                    Cancel
                  </button>
                </div>
              </form>
            )}
            
            <div style={styles.grid}>
              {units.map(unit => (
                <div key={unit.unit_id} style={styles.card}>
                  <h3>{unit.unit_number}</h3>
                  <p><strong>Site:</strong> {unit.site}</p>
                  <p><strong>Rate:</strong> ${unit.monthly_rate}/month</p>
                  <p><strong>Status:</strong> {unit.status}</p>
                  <p><strong>Location:</strong> {unit.location}</p>
                  <div style={styles.features}>
                    {unit.features && unit.features.map(feature => (
                      <span key={feature.feature_id} style={styles.featureTag}>
                        {feature.name}
                      </span>
                    ))}
                  </div>
                  <div style={styles.buttonGroup}>
                    <button
                      onClick={() => handleEdit(unit)}
                      style={styles.editButton}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUnit(unit.unit_id)}
                      style={styles.deleteButton}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div>
            <h2>Bookings</h2>
            <div style={styles.grid}>
              {bookings.map(booking => (
                <div key={booking.booking_id} style={styles.card}>
                  <h3>Booking #{booking.booking_id}</h3>
                  <p><strong>User ID:</strong> {booking.user_id}</p>
                  <p><strong>Unit ID:</strong> {booking.unit_id}</p>
                  <p><strong>Start:</strong> {booking.start_date}</p>
                  <p><strong>End:</strong> {booking.end_date}</p>
                  <p><strong>Cost:</strong> ${booking.total_cost}</p>
                  <p><strong>Status:</strong> {booking.status}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div>
            <h2>Features</h2>
            <div style={styles.grid}>
              {features.map(feature => (
                <div key={feature.feature_id} style={styles.card}>
                  <h3>{feature.name}</h3>
                  <p><strong>ID:</strong> {feature.feature_id}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  tabs: {
    display: 'flex',
    marginBottom: '2rem',
    borderBottom: '1px solid #ddd',
  },
  tab: {
    padding: '1rem 2rem',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    borderBottom: '2px solid transparent',
  },
  activeTab: {
    borderBottom: '2px solid #F59E0B',
    color: '#F59E0B',
  },
  content: {
    minHeight: '400px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1rem',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    backgroundColor: 'white',
  },
  features: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    margin: '0.5rem 0',
  },
  featureTag: {
    backgroundColor: '#e9ecef',
    padding: '0.25rem 0.5rem',
    borderRadius: '12px',
    fontSize: '0.75rem',
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    fontSize: '1.2rem',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  createButton: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  form: {
    backgroundColor: '#f8f9fa',
    padding: '2rem',
    borderRadius: '8px',
    marginBottom: '2rem',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '1rem',
  },
  input: {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  formButtons: {
    display: 'flex',
    gap: '1rem',
  },
  saveButton: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.5rem',
  },
  editButton: {
    backgroundColor: '#ffc107',
    color: 'black',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default AdminDashboard;