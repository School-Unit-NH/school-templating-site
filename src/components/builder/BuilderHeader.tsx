import React, { useContext, useRef, useState } from 'react';
import {
    Download,
    Eye,
    LayoutTemplate,
    Layers,
    Moon,
    PencilLine,
    RotateCcw,
    Sun,
    Upload,
} from 'lucide-react';
import type { BuilderStep } from '../../types';
import { useBuilder } from '../../contexts/BuilderContext';
import { ThemeContext } from '../../contexts/ThemeContext';
import { exportProjectJson, parseImportedProjectJson } from '../../utils/projectStorage';

const STEPS: { id: BuilderStep; num: string; label: string; icon: React.ReactNode }[] = [
    {
        id: 'template',
        num: '1',
        label: 'Choose Template',
        icon: <LayoutTemplate className="h-3.5 w-3.5" />,
    },
    {
        id: 'arrange',
        num: '2',
        label: 'Arrange & Swap',
        icon: <Layers className="h-3.5 w-3.5" />,
    },
    {
        id: 'edit',
        num: '3',
        label: 'Edit Content',
        icon: <PencilLine className="h-3.5 w-3.5" />,
    },
];

export const BuilderHeader: React.FC = () => {
    const {
        project,
        setStep,
        setIsPreviewMode,
        resetCurrentTemplate,
        importProject,
    } = useBuilder();
    const { theme, toggleTheme } = useContext(ThemeContext);
    const importInputRef = useRef<HTMLInputElement>(null);
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const flashStatus = (msg: string) => {
        setStatusMessage(msg);
        window.setTimeout(() => setStatusMessage(null), 3000);
    };

    const handleThemeToggle = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        toggleTheme(next);
        if (next === 'dark') {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    };

    const handleExport = () => {
        exportProjectJson(project);
        flashStatus('Exported JSON');
    };

    const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const text = await file.text();
            const parsed = parseImportedProjectJson(text);
            importProject(parsed);
            flashStatus('Imported project');
        } catch (err) {
            flashStatus(err instanceof Error ? err.message : 'Import failed');
        } finally {
            e.target.value = '';
        }
    };

    const handleReset = () => {
        resetCurrentTemplate();
        flashStatus('Reset to defaults');
    };

    return (
        <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
                {/* Brand */}
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-zinc-900 bg-zinc-900 font-mono text-xs font-black text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                        WF
                    </div>
                    <div className="leading-tight">
                        <div className="text-sm font-bold tracking-tight text-zinc-950 dark:text-white">
                            Wireframe Studio
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            Landing Page Builder
                        </div>
                    </div>
                </div>

                {/* 3-Step Stepper */}
                <nav
                    aria-label="Builder steps"
                    className="order-3 flex w-full items-center justify-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/80 lg:order-2 lg:w-auto"
                >
                    {STEPS.map((step) => {
                        const isActive = project.currentStep === step.id;
                        return (
                            <button
                                key={step.id}
                                type="button"
                                onClick={() => setStep(step.id)}
                                className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all lg:flex-initial ${
                                    isActive
                                        ? 'bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                                        : 'text-zinc-600 hover:bg-white/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                                }`}
                            >
                                <span
                                    className={`inline-flex h-4 w-4 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                                        isActive
                                            ? 'bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950'
                                            : 'border border-zinc-300 text-zinc-500 dark:border-zinc-700 dark:text-zinc-400'
                                    }`}
                                >
                                    {step.num}
                                </span>
                                <span className="hidden sm:inline">{step.icon}</span>
                                <span>{step.label}</span>
                            </button>
                        );
                    })}
                </nav>

                {/* Right Utilities */}
                <div className="order-2 flex items-center gap-1.5 lg:order-3">
                    {statusMessage && (
                        <span className="hidden rounded-md border border-zinc-300 bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 xl:inline-block">
                            {statusMessage}
                        </span>
                    )}

                    <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json,.json"
                        onChange={handleImportFile}
                        className="hidden"
                    />

                    <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        title="Import project JSON"
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        <Upload className="h-3.5 w-3.5" />
                        <span className="hidden md:inline">Import</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleExport}
                        title="Export project JSON"
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        <Download className="h-3.5 w-3.5" />
                        <span className="hidden md:inline">Export</span>
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                        title="Reset current template to defaults"
                        className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                    </button>

                    <button
                        type="button"
                        onClick={handleThemeToggle}
                        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        {theme === 'dark' ? (
                            <Sun className="h-3.5 w-3.5" />
                        ) : (
                            <Moon className="h-3.5 w-3.5" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsPreviewMode(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                    >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Preview</span>
                    </button>
                </div>
            </div>
        </header>
    );
};
