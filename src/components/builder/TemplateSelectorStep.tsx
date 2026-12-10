import React, { useState } from 'react';
import { ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
import { TEMPLATES, TEMPLATE_MAP } from '../../data/templates';
import { useBuilder } from '../../contexts/BuilderContext';
import { SectionRenderer } from '../sections/SectionRenderer';
import { ScaledPagePreview } from './ScaledPagePreview';

export const TemplateSelectorStep: React.FC = () => {
    const { project, selectTemplate, setStep } = useBuilder();
    const [fullView, setFullView] = useState(false);
    const activeTemplate = TEMPLATE_MAP[project.activeTemplateId];

    return (
        <div className="min-h-[calc(100vh-57px)] bg-zinc-100/80 dark:bg-zinc-950">
            {/* Simplified Compact Template Bar */}
            <div className="border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950 sm:px-6">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
                    {/* 5 Simple Template Selector Pills */}
                    <div
                        role="tablist"
                        aria-label="Landing page templates"
                        className="flex flex-wrap items-center gap-1.5"
                    >
                        {TEMPLATES.map((tpl, idx) => {
                            const isSelected = tpl.id === project.activeTemplateId;
                            return (
                                <button
                                    key={tpl.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isSelected}
                                    onClick={() => selectTemplate(tpl.id)}
                                    title={tpl.tagline}
                                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                                        isSelected
                                            ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                            : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600'
                                    }`}
                                >
                                    <span
                                        className={`font-mono text-[10px] ${
                                            isSelected
                                                ? 'text-zinc-300 dark:text-zinc-600'
                                                : 'text-zinc-400 dark:text-zinc-500'
                                        }`}
                                    >
                                        0{idx + 1}
                                    </span>
                                    <span>{tpl.name}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Actions: Full View Toggle + Next Step */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setFullView((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            {fullView ? (
                                <>
                                    <Minimize2 className="h-3.5 w-3.5" />
                                    <span>Fit Whole Page</span>
                                </>
                            ) : (
                                <>
                                    <Maximize2 className="h-3.5 w-3.5" />
                                    <span>Full View</span>
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep('arrange')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                            <span>Next: Arrange &amp; Swap</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Shrunk Whole-Page Preview OR Full 100% Scrollable View */}
            {fullView ? (
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                    <div className="overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                        {project.sections.map((section) => (
                            <SectionRenderer
                                key={section.instanceId}
                                instance={section}
                                interactive={false}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <ScaledPagePreview
                    sections={project.sections}
                    label={`${activeTemplate.name} · ${project.sections.length} sections`}
                />
            )}
        </div>
    );
};
