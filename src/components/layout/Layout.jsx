import React from 'react';
import { Activity } from 'lucide-react';

export function Layout({ children, userName }) {
    return (
        <div className="app-container">
            <header className="header">
                <Activity className="icon-glow" size={28} />
                <h1>Financial Advisor</h1>
                {userName && (
                    <span style={{
                        marginLeft: 'auto',
                        fontSize: '0.875rem',
                        color: 'rgba(255,255,255,0.5)',
                        fontWeight: 500,
                    }}>
                        👋 {userName}
                    </span>
                )}
            </header>
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
