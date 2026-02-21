import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import ChatScreen from './components/ChatScreen';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('welcome');

  const handleContinue = () => {
    setCurrentView('chat');
  };

  return (
    <>
      {currentView === 'welcome' ? (
        <WelcomeScreen onContinue={handleContinue} />
      ) : (
        <ChatScreen />
      )}
    </>
  );
}

export default App;
