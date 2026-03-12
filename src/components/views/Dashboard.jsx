import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function Dashboard({ data, onRestart }) {
    // Simple mock recommendation logic for now
    const income = parseInt(data.monthlyIncome) || 0;
    const expenses = parseInt(data.monthlyExpenses) || 0;
    const savings = income - expenses;

    return (
        <div style={{ width: '100%', maxWidth: '800px', animation: 'floatUp 0.6s ease' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Your Recommended Plan</h2>

            <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                <Card style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Financial Health</h3>
                    <p style={{ margin: '0.5rem 0' }}>Monthly Savings Potential: <strong style={{ color: 'var(--color-primary)' }}>₹{savings > 0 ? savings : 0}</strong></p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                        Based on your {data.riskAppetite} risk appetite, we've designed this breakdown.
                    </p>
                </Card>

                <Card style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Emergency Fund</h3>
                    <p style={{ margin: '0.5rem 0', color: 'var(--color-primary)' }}>Goal: ₹{expenses * 6}</p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                        Keep 6 months of expenses in a highly liquid asset like a savings account or Fixed Deposit.
                    </p>
                </Card>

                <Card style={{ padding: '2rem', gridColumn: '1 / -1' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Investment Allocation</h3>
                    <ul style={{ margin: '1rem 0 1rem 1.5rem', color: 'var(--color-text-muted)' }}>
                        <li style={{ marginBottom: '0.5rem' }}><strong>Mutual Funds (SIP):</strong> ₹{Math.floor(savings * 0.6)}/mo - Wealth Creation</li>
                        <li style={{ marginBottom: '0.5rem' }}><strong>Debt / PPF:</strong> ₹{Math.floor(savings * 0.3)}/mo - Stability</li>
                        <li style={{ marginBottom: '0.5rem' }}><strong>Health Insurance:</strong> Allocate ₹{Math.floor(savings * 0.1)}/mo premiums to cover medical emergencies.</li>
                    </ul>
                </Card>
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <Button variant="secondary" onClick={onRestart}>Retake Questionnaire</Button>
            </div>
        </div>
    );
}
