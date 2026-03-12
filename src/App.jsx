import React, { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Landing } from './components/views/Landing';
import { Questionnaire } from './components/views/Questionnaire';
import { Dashboard } from './components/views/Dashboard';

function App() {
    const [view, setView] = useState('landing');
    const [userData, setUserData] = useState(null);

    const startQuestionnaire = () => setView('questionnaire');
    const finishQuestionnaire = (data) => {
        setUserData(data);
        setView('dashboard');
    };

    return (
        <Layout>
            {view === 'landing' && <Landing onStart={startQuestionnaire} />}
            {view === 'questionnaire' && <Questionnaire onComplete={finishQuestionnaire} />}
            {view === 'dashboard' && <Dashboard data={userData} onRestart={() => setView('landing')} />}
        </Layout>
    );
}

export default App;
