import React from 'react';
import logoImg from '../assets/logo.png';

export default function Logo({ size = 120, showText = true }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <div style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        background: '#4C1D95',
      }}>
        <img
          src={logoImg}
          alt="GalliQueen Logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.15)',
          }}
        />
      </div>
      {showText && (
        <div style={{ textAlign: 'center' }}>
          <h1 style={{
            fontSize: size * 0.28,
            fontWeight: 800,
            color: '#D4A843',
            fontFamily: 'Outfit, sans-serif',
            letterSpacing: 1,
          }}>
            GalliQueen
          </h1>
          <p style={{
            fontSize: size * 0.09,
            color: '#D4A843',
            fontWeight: 600,
            fontFamily: 'Outfit, sans-serif',
            marginTop: 2,
          }}>
            👑 Grow Beyond Your Galli
          </p>
        </div>
      )}
    </div>
  );
}
