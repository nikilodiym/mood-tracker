import React from 'react';

const MoodCard = ({ mood, comment, isHistoryItem = false }) => {
    const getMoodData = (moodValue) => {
        const moodMap = {
            good: { emoji: '😊', label: 'Гарний', color: '#4CAF50' },
            neutral: { emoji: '😐', label: 'Нейтральний', color: '#9E9E9E' },
            bad: { emoji: '😞', label: 'Поганий', color: '#F44336' }
        };
        return moodMap[moodValue] || { emoji: '❓', label: 'Настрій не вказано', color: '#DDD' };
    };

    const { emoji, label, color } = getMoodData(mood);

    const cardStyle = {
        backgroundColor: color,
        borderRadius: '15px',
        padding: isHistoryItem ? '15px' : '25px',
        color: 'white',
        boxShadow: '0 6px 25px rgba(0, 0, 0, 0.15)',
        margin: '0 auto',
        maxWidth: '600px',
        opacity: isHistoryItem ? 0.9 : 1,
        transform: isHistoryItem ? 'scale(0.95)' : 'scale(1)',
        transition: 'all 0.3s ease'
    };

    const displayStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
    };

    const emojiStyle = {
        fontSize: isHistoryItem ? '2.5rem' : '4rem',
        flexShrink: 0
    };

    const infoStyle = {
        flex: 1,
        textAlign: 'left'
    };

    const titleStyle = {
        margin: '0 0 10px 0',
        fontSize: isHistoryItem ? '1.1rem' : '1.4rem',
        fontWeight: '600',
        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
    };

    const commentStyle = {
        fontSize: isHistoryItem ? '0.95rem' : '1.1rem',
        lineHeight: '1.4',
        background: 'rgba(255, 255, 255, 0.2)',
        padding: isHistoryItem ? '8px' : '12px',
        borderRadius: '8px',
        borderLeft: '4px solid rgba(255, 255, 255, 0.5)'
    };

    return (
        <div style={cardStyle}>
            <div style={displayStyle}>
                <span style={emojiStyle}>{emoji}</span>
                <div style={infoStyle}>
                    <h3 style={titleStyle}>
                        Ваш настрій {isHistoryItem ? 'був' : 'сьогодні'}: {label}
                    </h3>
                    {comment && (
                        <div style={commentStyle}>
                            <strong style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem' }}>
                                КОМЕНТАР:
                            </strong>
                            "{comment}"
                        </div>
                    )}
                    {!comment && !mood && (
                        <p style={{ fontStyle: 'italic', opacity: 0.8, margin: 0 }}>
                            Настрій не вказано
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MoodCard;