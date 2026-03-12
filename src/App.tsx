import React, { useState } from 'react';
import { Component as LoginPage } from './components/ui/animated-characters-login-page';
import { Layout } from './components/layout/Layout';
import { Questionnaire } from './components/views/Questionnaire';
import { Dashboard } from './components/views/Dashboard';

type View = 'login' | 'questionnaire' | 'dashboard';

interface UserData {
    age: string;
    maritalStatus: string;
    dependents: string;
    monthlyIncome: string;
    monthlyExpenses: string;
    riskAppetite: string;
}

function App() {
    const [view, setView] = useState<View>('login');
    const [loggedInUser, setLoggedInUser] = useState<string>('');
    const [userData, setUserData] = useState<UserData | null>(null);

    const handleLogin = (userName: string) => {
        setLoggedInUser(userName);
        setView('questionnaire');
    };

    const handleQuestionnaireComplete = (data: UserData) => {
        setUserData(data);
        setView('dashboard');
    };

    const handleRestart = () => {
        setView('questionnaire');
        setUserData(null);
    };

    if (view === 'login') {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <Layout userName={loggedInUser}>
            {view === 'questionnaire' && (
                <Questionnaire onComplete={handleQuestionnaireComplete} />
            )}
            {view === 'dashboard' && userData && (
                <Dashboard data={userData} onRestart={handleRestart} />
            )}
        </Layout>
    );
}

export default App;
