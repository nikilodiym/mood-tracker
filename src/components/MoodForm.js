import React, { useState } from 'react';
import './MoodForm.css';

const MoodForm = ({ onMoodSubmit }) => {
    const [selectedMood, setSelectedMood] = useState('');
    const [comment, setComment] = useState('');

    const moods = [
        { emoji: '😊', value: 'good', label: 'Гарний' },
        { emoji: '😐', value: 'neutral', label: 'Нейтральний' },
        { emoji: '😞', value: 'bad', label: 'Поганий' }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedMood || comment.trim()) {
            onMoodSubmit(selectedMood, comment.trim());
        }
    };

    const handleMoodSelect = (moodValue) => {
        setSelectedMood(moodValue);
    };

    return (
        <form className="mood-form" onSubmit={handleSubmit}>
            <div className="mood-buttons">
                <h3>Як твій настрій сьогодні?</h3>
                <div className="buttons-container">
                    {moods.map(({ emoji, value, label }) => (
                        <button
                            key={value}
                            type="button"
                            className={`mood-button ${selectedMood === value ? 'selected' : ''}`}
                            onClick={() => handleMoodSelect(value)}
                            title={label}
                        >
                            <span className="mood-emoji">{emoji}</span>
                            <span className="mood-label">{label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="comment-section">
                <label htmlFor="comment">
                    💭 Що вплинуло на твій настрій?
                </label>
                <textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Розкажи про свій день..."
                    rows={3}
                />
            </div>

            <button type="submit" className="submit-button">
                💾 Зберегти настрій
            </button>
        </form>
    );
};

export default MoodForm;