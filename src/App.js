import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import MedicationsWeb from './pages/MedicationsWeb';
import MoodCheck from './pages/MoodCheck';
import Resources from './pages/Resources';
import Achievements from './pages/Achievements';

function App() {
  // Global state
  const [darkMode, setDarkMode] = useState(false);
  const [points, setPoints] = useState(0);
  const [petLevel, setPetLevel] = useState(1);
  const [petMood, setPetMood] = useState('happy');
  const [streak, setStreak] = useState(7);

  const sharedProps = {
    darkMode,
    setDarkMode,
    points,
    setPoints,
    petLevel,
    setPetLevel,
    petMood,
    setPetMood,
    streak
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/medications" replace />} />
          <Route path="/medications" element={<MedicationsWeb {...sharedProps} />} />
          <Route path="/mood-check" element={<MoodCheck {...sharedProps} />} />
          <Route path="/resources" element={<Resources {...sharedProps} />} />
          <Route path="/achievements" element={<Achievements {...sharedProps} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;