import React, { useContext } from 'react';
import { EyeOff, Moon, Sun } from 'lucide-react';
import { useBuilder } from '../../contexts/BuilderContext';
import { ThemeContext } from '../../contexts/ThemeContext';

export const PreviewOverlay: React.FC = () => {
    const { setIsPreviewMode } = useBuilder();
    const { theme, toggleTheme } = useContext(ThemeContext);

    const handleThemeToggle = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        toggleTheme(next);
        localStorage.setItem('theme', next);
    };

    return (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-zinc-300 bg-white/95 px-3 py-2 shadow-xl backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95">
            <span className="pl-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                Preview Mode
            </span>
            <button
                type="button"
                onClick={handleThemeToggle}
                title="Toggle light/dark theme"
                className="rounded-full border border-zinc-200 p-1.5 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <button
                type="button"
                onClick={() => setIsPreviewMode(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
                <EyeOff className="h-3.5 w-3.5" />
                Exit Preview
            </button>
        </div>
    );
};
