import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function Header({ title, onBack, light, rightAction }) {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 20,
            minHeight: 40,
        }}>
            {onBack && (
                <button onClick={onBack} style={{
                    width: 40,
                    height: 40,
                    borderRadius: 'var(--radius-full)',
                    background: light ? 'rgba(255,255,255,0.15)' : 'var(--bg-input)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: 'none',
                }}>
                    <ArrowLeft size={20} color={light ? 'white' : 'var(--text-primary)'} />
                </button>
            )}
            <h3 style={{ flex: 1, color: light ? 'white' : 'var(--text-primary)', fontSize: 18 }}>{title}</h3>
            {rightAction}
        </div>
    );
}
