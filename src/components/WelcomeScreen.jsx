import { MessageCircle, Sparkles } from 'lucide-react';
import './WelcomeScreen.css';

function WelcomeScreen({ onContinue }) {
    return (
        <div className="welcome-screen">
            <div className="welcome-content">
                {/* Logo with animated glow */}
                <div className="logo-container">
                    <div className="logo-icon">
                        <MessageCircle size={80} strokeWidth={1.5} />
                        <Sparkles className="sparkle-icon" size={32} />
                    </div>
                </div>

                {/* Title */}
                <h1 className="welcome-title">Chatify</h1>
                <p className="welcome-subtitle">Your AI-Powered Conversation Partner</p>

                {/* Enter Button */}
                <button className="enter-button" onClick={onContinue}>
                    <span>Enter</span>
                    <div className="button-glow"></div>
                </button>
            </div>
        </div>
    );
}

export default WelcomeScreen;
