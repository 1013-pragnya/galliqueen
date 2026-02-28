import React from 'react';
import { Crown, Clock } from 'lucide-react';

export default function SubscriptionBanner({ daysRemaining, isTrial, onSubscribe }) {
    if (isTrial) {
        return (
            <div style={{
                background: 'linear-gradient(135deg, var(--gold-100), var(--peach-200))',
                borderRadius: 'var(--radius-lg)',
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                border: '1px solid var(--gold-300)',
            }}>
                <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--gold-500), var(--gold-600))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                }}>
                    <Crown size={22} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                        Free Trial: {daysRemaining} days left 💜
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                        Then only ₹29/month
                    </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={14} color="var(--gold-600)" />
                </div>
            </div>
        );
    }

    return (
        <div style={{
            background: 'var(--error-bg)',
            borderRadius: 'var(--radius-lg)',
            padding: 16,
            border: '1px solid #FECACA',
        }}>
            <p style={{ fontWeight: 600, color: 'var(--error)', fontSize: 14 }}>
                Trial ended — Subscribe to continue
            </p>
            <button className="btn btn-primary btn-sm" style={{ marginTop: 10, width: 'auto' }}
                onClick={onSubscribe}>
                Subscribe — ₹29/month
            </button>
        </div>
    );
}
