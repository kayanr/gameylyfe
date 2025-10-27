import React from 'react';
import PageLayout from '../components/layout/PageLayout';

const Resources = ({ 
  darkMode, 
  setDarkMode, 
  points,
  petLevel,
  petMood,
  streak
}) => {
  const tips = [
    "📚 Explore mental health resources",
    "🆘 Crisis support is always available"
  ];

  return (
    <PageLayout
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      points={points}
      petLevel={petLevel}
      petMood={petMood}
      takenCount={0}
      remainingCount={0}
      streak={streak}
      tips={tips}
    >
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: darkMode ? '#f1f5f9' : '#1e293b' }}>
          Resources
        </h2>
        <p style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
          Mental health resources page coming soon...
        </p>
      </div>
    </PageLayout>
  );
};

export default Resources;