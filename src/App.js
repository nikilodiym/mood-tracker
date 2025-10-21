import React, { useState } from 'react';
import MoodForm from './components/MoodForm';
import MoodCard from './components/MoodCard';
import './App.css';

function App() {
  const [currentMood, setCurrentMood] = useState('');
  const [comment, setComment] = useState('');
  const [moodHistory, setMoodHistory] = useState([]);

  const handleMoodSubmit = (mood, userComment) => {
    setCurrentMood(mood);
    setComment(userComment);
    
    // Add to history with timestamp
    const newEntry = {
      id: Date.now(),
      mood,
      comment: userComment,
      timestamp: new Date().toLocaleString('uk-UA')
    };
    setMoodHistory(prev => [newEntry, ...prev]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎭 Mood Tracker</h1>
        <p>Відстежуй свій настрій протягом дня</p>
      </header>
      
      <main className="App-main">
        <MoodForm onMoodSubmit={handleMoodSubmit} />
        
        {(currentMood || comment) && (
          <MoodCard 
            mood={currentMood} 
            comment={comment} 
          />
        )}
        
        {moodHistory.length > 0 && (
          <div className="mood-history">
            <h3>📋 Історія настроїв</h3>
            {moodHistory.map(({ id, mood, comment, timestamp }) => (
              <div key={id} className="history-item">
                <small>{timestamp}</small>
                <MoodCard mood={mood} comment={comment} isHistoryItem={true} />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;