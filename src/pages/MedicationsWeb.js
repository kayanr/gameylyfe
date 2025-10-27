import React, { useState, useEffect } from 'react';
import PageLayout from '../components/layout/PageLayout';
import './MedicationsWeb.css';

const MedicationsWeb = ({ 
  darkMode, 
  setDarkMode, 
  points, 
  setPoints,
  petLevel,
  setPetLevel,
  petMood,
  setPetMood,
  streak
}) => {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: 'Sertraline',
      dosage: '50mg',
      frequency: 'Daily',
      time: '9:00 AM',
      taken: false,
      notes: 'Take with food'
    },
    {
      id: 2,
      name: 'Vitamin D',
      dosage: '2000 IU',
      frequency: 'Daily',
      time: '12:00 PM',
      taken: false,
      notes: 'With lunch'
    },
    {
      id: 3,
      name: 'Melatonin',
      dosage: '5mg',
      frequency: 'Daily',
      time: '10:00 PM',
      taken: false,
      notes: 'For sleep'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newMed, setNewMed] = useState({ 
    name: '', 
    dosage: '', 
    frequency: 'Daily',
    time: '',
    notes: '' 
  });
  const [selectedMed, setSelectedMed] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const tips = [
    "Set alarms for each medication time to build consistency.",
    "Keep medications visible as a reminder."
  ];

  useEffect(() => {
    // Update pet mood based on medication compliance
    const takenCount = medications.filter(m => m.taken).length;
    const totalCount = medications.length;
    const compliance = totalCount > 0 ? (takenCount / totalCount) * 100 : 0;
    
    if (compliance >= 80) {
      setPetMood('excited');
    } else if (compliance >= 50) {
      setPetMood('happy');
    } else if (compliance > 0) {
      setPetMood('neutral');
    } else {
      setPetMood('sad');
    }
  }, [medications, setPetMood]);

  const handleMedicationToggle = (id) => {
    setMedications(meds =>
      meds.map(med => {
        if (med.id === id) {
          const updatedMed = { ...med, taken: !med.taken };
          if (updatedMed.taken && !med.taken) {
            setPoints(points + 10);
            // Level up pet every 50 points
            if ((points + 10) % 50 === 0) {
              setPetLevel(petLevel + 1);
            }
          } else if (!updatedMed.taken && med.taken) {
            setPoints(Math.max(0, points - 10));
          }
          return updatedMed;
        }
        return med;
      })
    );
  };

  const handleAddMedication = () => {
    if (newMed.name && newMed.dosage && newMed.time) {
      setMedications([...medications, {
        id: Date.now(),
        ...newMed,
        taken: false
      }]);
      setNewMed({ 
        name: '', 
        dosage: '', 
        frequency: 'Daily',
        time: '',
        notes: '' 
      });
      setShowAddForm(false);
    }
  };

  const handleDeleteMedication = (id) => {
    setMedications(medications.filter(med => med.id !== id));
    setSelectedMed(null);
  };

  const filteredMedications = medications.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.notes.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const takenCount = medications.filter(m => m.taken).length;
  const remainingCount = medications.length - takenCount;

  return (
    <PageLayout
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      points={points}
      petLevel={petLevel}
      petMood={petMood}
      takenCount={takenCount}
      remainingCount={remainingCount}
      streak={streak}
      tips={tips}
    >
      <div className="content-header">
        <div>
          <h2>Medications</h2>
          <p className="date-display">{getCurrentDate()}</p>
        </div>
        <div className="header-actions">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search medications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            className="add-btn-primary"
            onClick={() => setShowAddForm(true)}
          >
            + Add Medication
          </button>
        </div>
      </div>

      {/* Medications Grid */}
      <div className="medications-grid">
        {filteredMedications.map(med => (
          <div 
            key={med.id} 
            className={`medication-card ${med.taken ? 'completed' : ''}`}
            onClick={() => setSelectedMed(selectedMed?.id === med.id ? null : med)}
          >
            <div className="med-card-header">
              <h3>{med.name}</h3>
              <button 
                className={`check-btn ${med.taken ? 'checked' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMedicationToggle(med.id);
                }}
              >
                {med.taken ? '✓' : ''}
              </button>
            </div>
            <div className="med-card-body">
              <div className="med-detail">
                <span className="detail-icon">💊</span>
                <span>{med.dosage}</span>
              </div>
              <div className="med-detail">
                <span className="detail-icon">⏰</span>
                <span>{med.time}</span>
              </div>
              <div className="med-detail">
                <span className="detail-icon">🔄</span>
                <span>{med.frequency}</span>
              </div>
              {med.notes && (
                <div className="med-notes">
                  <span className="detail-icon">📝</span>
                  <span>{med.notes}</span>
                </div>
              )}
            </div>
            {selectedMed?.id === med.id && (
              <div className="med-card-actions">
                <button 
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteMedication(med.id);
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Medication Modal */}
      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Medication</h2>
              <button 
                className="close-btn"
                onClick={() => setShowAddForm(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Medication Name *</label>
                <input
                  type="text"
                  value={newMed.name}
                  onChange={(e) => setNewMed({...newMed, name: e.target.value})}
                  placeholder="e.g., Sertraline"
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Dosage *</label>
                  <input
                    type="text"
                    value={newMed.dosage}
                    onChange={(e) => setNewMed({...newMed, dosage: e.target.value})}
                    placeholder="e.g., 50mg"
                  />
                </div>
                <div className="form-group">
                  <label>Time *</label>
                  <input
                    type="text"
                    value={newMed.time}
                    onChange={(e) => setNewMed({...newMed, time: e.target.value})}
                    placeholder="e.g., 9:00 AM"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Frequency</label>
                <select 
                  value={newMed.frequency}
                  onChange={(e) => setNewMed({...newMed, frequency: e.target.value})}
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="As Needed">As Needed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Notes (Optional)</label>
                <textarea
                  value={newMed.notes}
                  onChange={(e) => setNewMed({...newMed, notes: e.target.value})}
                  placeholder="e.g., Take with food"
                  rows="3"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="cancel-btn"
                onClick={() => setShowAddForm(false)}
              >
                Cancel
              </button>
              <button 
                className="save-btn"
                onClick={handleAddMedication}
              >
                Save Medication
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default MedicationsWeb;