import React, { useState } from 'react';
import { Search, Mic, MicOff } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder }) {
    const [isListening, setIsListening] = useState(false);

    const startVoiceSearch = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert('Voice search is not supported in this browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US'; // Default to English, but it usually picks up other accents too
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            onChange(transcript);
            setIsListening(false);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-full)',
            padding: '0 16px',
            boxShadow: 'var(--shadow-sm)',
            border: `1px solid ${isListening ? 'var(--purple-500)' : 'var(--purple-100)'}`,
            transition: 'border-color 0.2s ease',
        }}>
            <Search size={18} color="var(--text-tertiary)" />
            <input
                className="input"
                style={{ background: 'transparent', padding: '12px 0', flex: 1, border: 'none', fontSize: 14 }}
                placeholder={isListening ? 'Listening...' : (placeholder || 'Search...')}
                value={value}
                onChange={e => onChange(e.target.value)}
            />
            <button
                onClick={startVoiceSearch}
                style={{
                    background: 'none',
                    border: 'none',
                    padding: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isListening ? 'var(--purple-600)' : 'var(--text-tertiary)',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease'
                }}
                title="Voice Search"
            >
                {isListening ? <Mic size={20} className="pulse-animation" /> : <Mic size={20} />}
            </button>
        </div>
    );
}
