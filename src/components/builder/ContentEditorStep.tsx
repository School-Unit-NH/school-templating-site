import React from 'react';
import { ArrowLeft, Eye, ImagePlus, MousePointerClick } from 'lucide-react';
import { CATEGORY_LABELS, SECTION_DEFINITION_MAP } from '../../data/templates';
import { useBuilder } from '../../contexts/BuilderContext';
import { SectionRenderer } from '../sections/SectionRenderer';

export const ContentEditorStep: React.FC = () => {
    const { project, setStep, setIsPreviewMode, openImagePicker } = useBuilder();

    return (
        <div className="min-h-screen bg-zinc-100/70 pb-20 dark:bg-zinc-950">
            {/* Helper Bar */}
            <div className="border-b border-zinc-200 bg-white px-4 py-4 dark:border-zinc-800 dark:bg-zinc-950 sm:px-6">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-300 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                            <MousePointerClick className="h-4 w-4" />
                        </div>
                        <div>
                            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                                Step 3 of 3 · Content &amp; Media
                            </span>
                            <h1 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white sm:text-xl">
                                Click any text to edit · Click any image box to upload or pick from
                                your gallery
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setStep('arrange')}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back to Arrange
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsPreviewMode(true)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Clean Preview</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Interactive Sections Canvas */}
            <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
                <div className="overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                    {project.sections.map((section, idx) => {
                        const def = SECTION_DEFINITION_MAP[section.definitionId];
                        const imageFields = def?.imageFields ?? [];
                        const filledCount = imageFields.filter(
                            (field) => Boolean(section.imageValues[field.key])
                        ).length;

                        return (
                            <div key={section.instanceId} className="group/sec relative">
                                {/* Subtle floating section header pill on hover / top-left */}
                                <div className="pointer-events-none absolute left-4 right-4 top-3 z-20 flex items-center justify-between">
                                    <span className="rounded-md border border-zinc-300 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 opacity-75 shadow-sm transition group-hover/sec:opacity-100 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-400">
                                        0{idx + 1} · {def ? CATEGORY_LABELS[def.category] : 'Section'} ·{' '}
                                        {def?.name}
                                    </span>

                                    {imageFields.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                openImagePicker({
                                                    instanceId: section.instanceId,
                                                    sectionName: def?.name ?? 'Section',
                                                    fieldKey: imageFields[0].key,
                                                })
                                            }
                                            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-zinc-800 shadow-sm transition hover:border-zinc-900 hover:bg-zinc-900 hover:text-white dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-200 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
                                        >
                                            <ImagePlus className="h-3.5 w-3.5" />
                                            <span>
                                                Images ({filledCount}/{imageFields.length})
                                            </span>
                                        </button>
                                    )}
                                </div>

                                <SectionRenderer instance={section} interactive={true} />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
