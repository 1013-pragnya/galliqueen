import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Send, Bot, Sparkles, X, User } from 'lucide-react';
import { createPortal } from 'react-dom';

export default function ChatSupport({ onClose }) {
    const { userId, messages: rawMessages, sendMessage } = useApp();
    const [newMessage, setNewMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [rawMessages]);

    // Initial greeting message if chat history is empty
    const messages = rawMessages.length > 0 ? rawMessages : [
        { _id: 'welcome', role: 'assistant', content: 'Hi there! I am the GalliQueen Support Assistant ✨ How can I help you today?' }
    ];

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !userId) return;

        const content = newMessage.trim();
        setNewMessage('');
        setIsTyping(true);

        try {
            await sendMessage(content);
        } catch (error) {
            console.error("Failed to send message:", error);
            setIsTyping(false);
        }
    };

    // Listen for the AI's reply to turn off the typing indicator
    useEffect(() => {
        if (rawMessages.length > 0 && rawMessages[rawMessages.length - 1].role === 'assistant') {
            setIsTyping(false);
        }
    }, [rawMessages]);

    const chatModal = (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end', // Aligns to bottom on mobile
            alignItems: 'center',       // Centers on desktop
            pointerEvents: 'none'       // Let clicks pass through the background
        }}>
            <div className="animate-slide-up" style={{
                pointerEvents: 'auto',      // Re-enable clicks for the chat window
                width: '100%',
                maxWidth: '400px',
                height: '80vh',
                maxHeight: '600px',
                backgroundColor: 'var(--bg-primary)',
                borderRadius: '24px 24px 0 0', // Rounded top corners
                boxShadow: '0 -8px 32px rgba(157, 23, 77, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                border: '1px solid rgba(124, 58, 237, 0.1)'
            }}>
                {/* Header */}
                <div style={{
                    padding: '16px 20px',
                    background: 'var(--accent-gradient)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                            width: 36, height: 36, borderRadius: '50%',
                            background: 'rgba(255,255,255,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Bot size={20} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Galli Assistant</h3>
                            <span style={{ fontSize: 12, opacity: 0.8, display: 'flex', alignItems: 'center', gap: 4 }}>
                                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }}></div>
                                Always here to help
                            </span>
                        </div>
                    </div>
                    <button onClick={onClose} style={{
                        background: 'transparent', border: 'none', color: 'white', cursor: 'pointer',
                        padding: 4, borderRadius: '50%', display: 'flex'
                    }}>
                        <X size={24} />
                    </button>
                </div>

                {/* Messages Area */}
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '20px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                    background: '#FDFBF7' // Very light warm background
                }}>
                    {messages.map((msg, i) => (
                        <div key={msg._id || i} style={{
                            display: 'flex',
                            flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                            alignItems: 'flex-end',
                            gap: 8,
                            animation: 'slideUp 0.3s ease forwards'
                        }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                                background: msg.role === 'user' ? 'var(--purple-100)' : 'linear-gradient(135deg, #7C3AED, #9D174D)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: msg.role === 'user' ? 'var(--purple-700)' : 'white'
                            }}>
                                {msg.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
                            </div>
                            <div style={{
                                maxWidth: '75%',
                                padding: '12px 16px',
                                borderRadius: '16px',
                                borderBottomRightRadius: msg.role === 'user' ? '4px' : '16px',
                                borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '16px',
                                background: msg.role === 'user' ? 'var(--purple-600)' : 'white',
                                color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                                boxShadow: msg.role === 'assistant' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                                fontSize: 14,
                                lineHeight: 1.5
                            }}>
                                {msg.content}
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginTop: 4 }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                                background: 'linear-gradient(135deg, #7C3AED, #9D174D)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white'
                            }}>
                                <Bot size={14} />
                            </div>
                            <div style={{
                                padding: '16px',
                                borderRadius: '16px',
                                borderBottomLeftRadius: '4px',
                                background: 'white',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                display: 'flex',
                                gap: 4
                            }}>
                                <div className="typing-dot" style={{ width: 6, height: 6, background: '#D1D5DB', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out' }}></div>
                                <div className="typing-dot" style={{ width: 6, height: 6, background: '#D1D5DB', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out', animationDelay: '0.2s' }}></div>
                                <div className="typing-dot" style={{ width: 6, height: 6, background: '#D1D5DB', borderRadius: '50%', animation: 'bounce 1.4s infinite ease-in-out', animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} style={{
                    padding: '16px',
                    background: 'white',
                    borderTop: '1px solid var(--border-light)',
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center'
                }}>
                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        disabled={!userId}
                        style={{
                            flex: 1,
                            padding: '12px 16px',
                            borderRadius: '24px',
                            border: '1px solid var(--border-light)',
                            background: '#F9FAFB',
                            fontSize: 14,
                            outline: 'none',
                            transition: 'all 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'var(--purple-400)'}
                        onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                    />
                    <button
                        type="submit"
                        disabled={!newMessage.trim() || !userId}
                        style={{
                            width: 44, height: 44, borderRadius: '50%',
                            background: newMessage.trim() ? 'var(--purple-600)' : '#E5E7EB',
                            color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: 'none', cursor: newMessage.trim() ? 'pointer' : 'default',
                            transition: 'background 0.2s', flexShrink: 0
                        }}
                    >
                        <Send size={18} style={{ marginLeft: 2 }} />
                    </button>
                </form>
                {!userId && (
                    <div style={{ padding: '0 16px 12px', fontSize: 11, textAlign: 'center', color: '#EF4444' }}>
                        Please log in to chat with the assistant.
                    </div>
                )}
            </div>
            <style>{`
                @keyframes bounce {
                    0%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-4px); }
                }
            `}</style>
        </div>
    );

    return createPortal(chatModal, document.body);
}
