import { useState } from 'react';
import HomePage from './pages/HomePage';
import { ThemeContext } from './contexts/ThemeContext';
import { BuilderProvider } from './contexts/BuilderProvider';

function getInitialTheme(): string {
    try {
        const stored = localStorage.getItem('theme');
        if (stored === 'dark' || stored === 'true') return 'dark';
    } catch {
        // Ignore storage errors
    }
    return 'light';
}

function App() {
    const [theme, toggleTheme] = useState<string>(getInitialTheme);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <BuilderProvider>
                <div className={theme === 'dark' ? 'dark' : ''}>
                    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
                        <HomePage />
                    </div>
                </div>
            </BuilderProvider>
        </ThemeContext.Provider>
    );
}

export default App;
