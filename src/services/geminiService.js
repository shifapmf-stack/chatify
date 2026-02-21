import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini AI client
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY || API_KEY === 'your_api_key_here') {
    console.warn('⚠️ Gemini API key not configured. Please add your API key to the .env file.');
}

const genAI = new GoogleGenerativeAI(API_KEY);

/**
 * Ask a question to Gemini AI and get a response
 * @param {string} question - The question to ask
 * @returns {Promise<string>} - The AI's response
 */
export async function askQuestion(question) {
    try {
        // Validate API key
        if (!API_KEY || API_KEY === 'your_api_key_here') {
            throw new Error('API key not configured. Please add your Gemini API key to the .env file.');
        }

        // Get the generative model (using gemini-pro for text)
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        // Generate content
        const result = await model.generateContent(question);
        const response = await result.response;
        const text = response.text();

        return text;
    } catch (error) {
        console.error('Error calling Gemini API:', error);

        // Provide user-friendly error messages
        if (error.message.includes('API key')) {
            throw new Error('Invalid API key. Please check your .env file and ensure you have a valid Gemini API key.');
        } else if (error.message.includes('quota')) {
            throw new Error('API quota exceeded. Please check your Google AI Studio quota limits.');
        } else if (error.message.includes('network') || error.message.includes('fetch')) {
            throw new Error('Network error. Please check your internet connection and try again.');
        } else {
            throw new Error(`Failed to get response from Gemini AI: ${error.message}`);
        }
    }
}

/**
 * Check if the API key is configured
 * @returns {boolean} - True if API key is configured
 */
export function isApiKeyConfigured() {
    return API_KEY && API_KEY !== 'your_api_key_here';
}
