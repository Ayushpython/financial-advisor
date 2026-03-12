import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function Landing({ onStart }) {
    return (
        <Card>
            <h2>Welcome to your Financial Future</h2>
            <p>Let's plan your investments together. We'll ask a few questions to build a personalized savings and investment strategy tailored to your life stage and goals.</p>
            <Button onClick={onStart}>Get Started</Button>
        </Card>
    );
}
