import React from 'react';
import PageLayout from '../components/layout/PageLayout';

const Achievements = ({ 
  darkMode, 
  setDarkMode, 
  points,
  petLevel,
  petMood,
  streak
}) => {
  const tips = [
    "🏆 Complete tasks to earn achievements",
    "⭐ Level up your pet by staying consistent"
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
          Achievements
        </h2>
        <p style={{ color: darkMode ? '#94a3b8' : '#64748b' }}>
          Achievements page coming soon...
        </p>
      </div>
    </PageLayout>
  );
};

export default Achievements;