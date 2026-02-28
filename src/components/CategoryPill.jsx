import React from 'react';

export default function CategoryPill({ icon, name, isActive, onClick }) {
    return (
        <button onClick={onClick} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: 13,
            fontWeight: 600,
            whiteSpace: 'nowrap',
            background: isActive ? 'var(--purple-700)' : 'var(--bg-card)',
            color: isActive ? 'white' : 'var(--text-secondary)',
            boxShadow: isActive ? 'var(--shadow-md)' : 'var(--shadow-sm)',
            border: isActive ? 'none' : '1px solid var(--purple-100)',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            flexShrink: 0,
        }}>
            <span style={{ fontSize: 16 }}>{icon}</span>
            {name}
        </button>
    );
}
