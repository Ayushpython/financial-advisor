import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { ProgressBar } from '../ui/ProgressBar';

export function Questionnaire({ onComplete }) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        age: '',
        maritalStatus: 'single',
        dependents: '0',
        monthlyIncome: '',
        monthlyExpenses: '',
        riskAppetite: 'medium'
    });

    const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
        else onComplete(formData);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const currentProgress = (step / 3) * 100;

    return (
        <div style={{ width: '100%', maxWidth: '600px', animation: 'floatUp 0.5s ease' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Step {step} of 3</h2>
            <ProgressBar progress={currentProgress} />

            <Card key={step} style={{ animation: 'floatUp 0.4s ease' }}>
                {step === 1 && (
                    <div>
                        <h3 style={{ marginBottom: '1.5rem' }}>Personal Information</h3>
                        <Input label="Age" type="number" placeholder="e.g., 28"
                            value={formData.age} onChange={e => updateField('age', e.target.value)} />

                        <div className="input-group">
                            <label className="input-label">Marital Status</label>
                            <select className="input-field" value={formData.maritalStatus} onChange={e => updateField('maritalStatus', e.target.value)}>
                                <option value="single">Single</option>
                                <option value="married">Married</option>
                            </select>
                        </div>

                        <Input label="Number of Dependents / Children" type="number" placeholder="e.g., 0"
                            value={formData.dependents} onChange={e => updateField('dependents', e.target.value)} />
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <h3 style={{ marginBottom: '1.5rem' }}>Financial Snapshot (Monthly)</h3>
                        <Input label="Monthly Income (₹)" type="number" placeholder="e.g., 60000"
                            value={formData.monthlyIncome} onChange={e => updateField('monthlyIncome', e.target.value)} />

                        <Input label="Monthly Expenses (₹)" type="number" placeholder="e.g., 30000"
                            value={formData.monthlyExpenses} onChange={e => updateField('monthlyExpenses', e.target.value)} />
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h3 style={{ marginBottom: '1.5rem' }}>Investment Goals & Risk</h3>
                        <div className="input-group">
                            <label className="input-label">Risk Appetite</label>
                            <select className="input-field" value={formData.riskAppetite} onChange={e => updateField('riskAppetite', e.target.value)}>
                                <option value="low">Low (Capital Preservation)</option>
                                <option value="medium">Medium (Balanced Growth)</option>
                                <option value="high">High (Maximum Returns)</option>
                            </select>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                            We'll use this information to recommend a personalized saving & investment strategy.
                        </p>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                    {step > 1 ? (
                        <Button variant="secondary" onClick={prevStep}>Back</Button>
                    ) : <div></div>}
                    <Button onClick={nextStep}>{step === 3 ? 'Get Recommendations' : 'Next'}</Button>
                </div>
            </Card>
        </div>
    );
}
