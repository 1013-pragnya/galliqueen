import React from 'react';

export default function ProductCard({ product, onAdd }) {
    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }} onClick={() => onAdd?.(product)}>
            <div style={{
                height: 100,
                background: 'var(--accent-gradient-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 40,
            }}>
                {product.category === 'food' ? '🍱' :
                    product.category === 'baking' ? '🧁' :
                        product.category === 'pickles' ? '🫙' :
                            product.category === 'mehendi' ? '🌿' :
                                product.category === 'sarees' ? '👗' :
                                    product.category === 'handicrafts' ? '🎨' :
                                        product.category === 'flour' ? '🌾' :
                                            product.category === 'stitching' ? '🧵' : '📦'}
            </div>
            <div style={{ padding: 12 }}>
                <h4 style={{ fontSize: 14, lineHeight: 1.3, marginBottom: 4 }}>{product.name}</h4>
                <p className="text-xs text-muted" style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                }}>
                    {product.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                    <span style={{ fontWeight: 700, color: 'var(--purple-700)', fontSize: 16 }}>
                        ₹{product.price}
                    </span>
                    {product.available ? (
                        <span className="badge badge-success" style={{ fontSize: 10 }}>Available</span>
                    ) : (
                        <span className="badge badge-error" style={{ fontSize: 10 }}>Sold Out</span>
                    )}
                </div>
            </div>
        </div>
    );
}
