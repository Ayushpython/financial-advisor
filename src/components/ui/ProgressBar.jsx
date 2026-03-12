import React from 'react';

export function ProgressBar({ progress, className = '' }) {
    return (
        <div className={`progress-bar-bg ${className}`}>
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
    );
}
