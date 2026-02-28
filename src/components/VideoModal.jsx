import React from 'react';
import { X } from 'lucide-react';

export default function VideoModal({ video, onClose }) {
    if (!video) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20
        }}>
            <button
                onClick={onClose}
                className="btn btn-icon"
                style={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white'
                }}
            >
                <X size={24} />
            </button>

            <div style={{
                width: '100%',
                maxWidth: 600,
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden'
            }}>
                <video
                    src={video.videoUrl}
                    controls
                    autoPlay
                    style={{ width: '100%', display: 'block' }}
                />
                <div style={{ padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{
                            fontSize: 12,
                            padding: '2px 8px',
                            borderRadius: 'var(--radius-full)',
                            background: video.type === 'seller' ? 'var(--purple-100)' : 'var(--blue-100)',
                            color: video.type === 'seller' ? 'var(--purple-700)' : 'var(--blue-700)',
                            fontWeight: 600
                        }}>
                            {video.type === 'seller' ? 'Seller Review' : 'Customer Review'}
                        </span>
                        <span className="text-sm text-muted">{video.duration}</span>
                    </div>
                    <h3 style={{ fontSize: 16 }}>{video.title}</h3>
                    <p className="text-sm text-muted" style={{ marginTop: 4 }}>
                        {video.name} {video.business && `• ${video.business}`}
                    </p>
                </div>
            </div>
        </div>
    );
}
