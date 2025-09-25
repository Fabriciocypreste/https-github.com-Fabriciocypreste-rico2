import React from 'react';
import { createRoot } from 'react-dom/client';
// FIX: Corrected import path for App component.
import App from './App';

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}