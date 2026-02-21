import { useState } from 'react';
import { Send, Sparkles, AlertCircle } from 'lucide-react';
import { askQuestion, isApiKeyConfigured } from '../services/geminiService';
import './ChatScreen.css';

function ChatScreen() {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAsk = async () => {
        if (!question.trim()) return;

        // Clear previous answer and error
        setAnswer('');
        setError('');
        setIsLoading(true);

        try {
            // Check if API key is configured
            if (!isApiKeyConfigured()) {
                throw new Error('Please add your Gemini API key to the .env file. Get your key from https://makersuite.google.com/app/apikey');
            }

            // Call Gemini API
            const response = await askQuestion(question);
            setAnswer(response);
        } catch (err) {
            console.error('Error:', err);
            setError(err.message || 'An unexpected error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAsk();
        }
    };

    return (
        <div className="chat-screen">
            <div className="chat-container">
                {/* Header */}
                <div className="chat-header">
                    <Sparkles className="header-icon" size={32} />
                    <h1 className="chat-title">Ask your QUESTION?</h1>
                </div>

                {/* Input Section */}
                <div className="input-section">
                    <div className="input-wrapper">
                        <textarea
                            className="question-input"
                            placeholder="Type your question here..."
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            onKeyPress={handleKeyPress}
                            rows={4}
                        />
                    </div>

                    <button
                        className="ask-button"
                        onClick={handleAsk}
                        disabled={!question.trim() || isLoading}
                    >
                        <Send size={20} />
                        <span>{isLoading ? 'Thinking...' : 'Ask'}</span>
                    </button>
                </div>

                {/* Error Section */}
                {error && (
                    <div className="error-section">
                        <AlertCircle size={20} />
                        <div className="error-content">{error}</div>
                    </div>
                )}

                {/* Answer Section */}
                {answer && (
                    <div className="answer-section">
                        <div className="answer-label">Answer:</div>
                        <div className="answer-content">
                            {answer}
                        </div>
                    </div>
                )}

                {/* Loading Indicator */}
                {isLoading && (
                    <div className="loading-indicator">
                        <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ChatScreen;
