import React from 'react';


export default function ReferralPie({ data, isDarkMode }) {
  const styles = {
    container: {
      padding: '20px',
      background: isDarkMode ? '#1f2937' : '#fff',
      borderRadius: '12px',
      boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
      color: isDarkMode ? '#e5e7eb' : '#111827',
      minHeight: '300px',
    },
    chartPlaceholder: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '250px',
      border: `2px dashed ${isDarkMode ? '#4b5563' : '#ccc'}`,
      borderRadius: '50%',
      margin: '20px auto 0',
      width: '250px',
    },
  };

  return (
    <div style={styles.container}>
      <h3 style={{ marginBottom: '15px' }}>Referral Status Overview</h3>
      <div style={styles.chartPlaceholder}>
       
      </div>
    </div>
  );
}
