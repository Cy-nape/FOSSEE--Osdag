import React from 'react';
import { Activity, Menu, Github } from 'lucide-react';

const Header = () => {
    return (
        <header style={{
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            padding: '16px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                    padding: '8px',
                    borderRadius: '8px',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Activity size={24} />
                </div>
                <div>
                    <h1 style={{
                        margin: 0,
                        fontSize: '1.25rem',
                        background: 'linear-gradient(90deg, #1e40af, #3b82f6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: 800
                    }}>
                        OSDAG Group Design
                    </h1>
                    <span style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: 500 }}>
                        Bridge Deck Screening Tool
                    </span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <button
                    onClick={() => window.open('https://github.com/Cy-nape/FOSSEE--Osdag/blob/main/README.md', '_blank')}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer', color: '#4b5563',
                        fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px'
                    }}
                >
                    Documentation
                </button>
                <div style={{ width: '1px', height: '20px', background: '#e5e7eb' }}></div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <div
                        onClick={() => window.open('https://github.com/Cy-nape', '_blank')}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                    >
                        <Github size={18} color="#374151" />
                    </div>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <Menu size={18} color="#374151" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
