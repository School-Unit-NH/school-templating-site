import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { useBuilder } from '../../contexts/BuilderContext';

export const TextEditModal: React.FC = () => {
    const { textEditTarget, closeTextEditor, updateSectionText } = useBuilder();
    const [draft, setDraft] = useState('');
    const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

    useEffect(() => {
        if (!textEditTarget) return;
        setDraft(textEditTarget.value);
        window.setTimeout(() => {
            inputRef.current?.focus();
            inputRef.current?.select();
        }, 20);
    }, [textEditTarget]);

    useEffect(() => {
        if (!textEditTarget) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closeTextEditor();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [textEditTarget, closeTextEditor]);

    if (!textEditTarget) return null;

    const handleSave = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const cleaned = draft.trim().length > 0 ? draft : textEditTarget.defaultValue;
        updateSectionText(textEditTarget.instanceId, textEditTarget.fieldKey, cleaned);
        closeTextEditor();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (textEditTarget.multiline) {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                handleSave();
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            handleSave();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
            onClick={closeTextEditor}
        >
            <form
                onSubmit={handleSave}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            >
                <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
                    <div>
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                            {textEditTarget.sectionName}
                        </div>
                        <h2 className="text-base font-bold text-zinc-950 dark:text-white">
                            Edit {textEditTarget.label}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={closeTextEditor}
                        aria-label="Close text editor"
                        className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="p-5">
                    <label
                        htmlFor="wireframe-text-input"
                        className="mb-2 flex items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                        <span>Text Content</span>
                        <span className="font-mono text-[11px]">{draft.length} chars</span>
                    </label>

                    {textEditTarget.multiline ? (
                        <textarea
                            id="wireframe-text-input"
                            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                            rows={4}
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type your copy here..."
                            className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition focus:border-zinc-900 focus:bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-200 dark:focus:bg-zinc-950"
                        />
                    ) : (
                        <input
                            id="wireframe-text-input"
                            ref={inputRef as React.RefObject<HTMLInputElement>}
                            type="text"
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type your text here..."
                            className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 outline-none transition focus:border-zinc-900 focus:bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-200 dark:focus:bg-zinc-950"
                        />
                    )}

                    <p className="mt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {textEditTarget.multiline
                            ? 'Press Ctrl+Enter (or Cmd+Enter) to save · Esc to cancel'
                            : 'Press Enter to save · Esc to cancel'}
                    </p>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                    <button
                        type="button"
                        onClick={() => setDraft(textEditTarget.defaultValue)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-200/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset Default
                    </button>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={closeTextEditor}
                            className="rounded-lg border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-lg bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                            Save Text
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};
