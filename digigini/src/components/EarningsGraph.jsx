import React from 'react';


export default function EarningsGraph({ isDarkMode }) {
  const styles = {
    container: {
      padding: '20px',
      background: isDarkMode ? '#1f2937' : '#fff',
      borderRadius: '12px',
      boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
      color: isDarkMode ? '#e5e7eb' : '#111827',
      minHeight: '300px',
    },
    graphPlaceholder: {
      height: '280px',
      background: isDarkMode ? '#374151' : '#f9fafb',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: '8px',
      marginTop: '15px',
    },
  };

  return (
    <div style={styles.container}>
      <h3 style={{ marginBottom: '10px' }}>Weekly Earnings Trend</h3>
      <div style={styles.graphPlaceholder}>
    
      </div>
    </div>
  );
}
