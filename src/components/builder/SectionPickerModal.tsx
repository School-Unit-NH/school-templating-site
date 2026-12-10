import React, { useEffect, useMemo, useState } from 'react';
import { Check, Image as ImageIcon, X } from 'lucide-react';
import type { SectionCategory, TemplateId } from '../../types';
import { CATEGORY_LABELS, SECTION_DEFINITIONS, TEMPLATES } from '../../data/templates';
import { useBuilder } from '../../contexts/BuilderContext';
import { SectionMiniDiagram } from '../wireframe/WireframeMiniDiagram';

export const SectionPickerModal: React.FC = () => {
    const { sectionPickerTarget, closeSectionPicker, swapSection, addSection } = useBuilder();

    const [scopeTab, setScopeTab] = useState<'matching' | 'all'>('matching');
    const [templateFilter, setTemplateFilter] = useState<TemplateId | 'all'>('all');
    const [categoryFilter, setCategoryFilter] = useState<SectionCategory | 'all'>('all');

    useEffect(() => {
        if (!sectionPickerTarget) return;
        if (sectionPickerTarget.mode === 'swap') {
            setScopeTab('matching');
            setTemplateFilter('all');
            setCategoryFilter(sectionPickerTarget.category);
        } else {
            setScopeTab('all');
            setTemplateFilter('all');
            setCategoryFilter(sectionPickerTarget.defaultCategory ?? 'all');
        }
    }, [sectionPickerTarget]);

    useEffect(() => {
        if (!sectionPickerTarget) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeSectionPicker();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [sectionPickerTarget, closeSectionPicker]);

    const filteredSections = useMemo(() => {
        if (!sectionPickerTarget) return [];
        return SECTION_DEFINITIONS.filter((def) => {
            if (sectionPickerTarget.mode === 'swap' && scopeTab === 'matching') {
                if (def.category !== sectionPickerTarget.category) return false;
            } else {
                if (categoryFilter !== 'all' && def.category !== categoryFilter) return false;
            }
            if (templateFilter !== 'all' && def.templateId !== templateFilter) return false;
            return true;
        });
    }, [sectionPickerTarget, scopeTab, templateFilter, categoryFilter]);

    if (!sectionPickerTarget) return null;

    const isSwap = sectionPickerTarget.mode === 'swap';

    const handleChoose = (definitionId: string) => {
        if (isSwap) {
            swapSection(sectionPickerTarget.instanceId, definitionId);
        } else {
            addSection(definitionId, sectionPickerTarget.insertAtIndex);
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
            onClick={closeSectionPicker}
        >
            <div
                className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
                    <div>
                        <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                            {isSwap ? 'Swap Section' : 'Add Section'}
                        </h2>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {isSwap
                                ? 'Choose a matching layout or browse all 20 sections from all 5 templates.'
                                : 'Insert any of the 20 wireframe sections across all 5 templates.'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={closeSectionPicker}
                        aria-label="Close section picker"
                        className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Filter Bar */}
                <div className="space-y-3 border-b border-zinc-200 bg-zinc-50 px-6 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        {isSwap ? (
                            <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950">
                                <button
                                    type="button"
                                    onClick={() => setScopeTab('matching')}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                        scopeTab === 'matching'
                                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                                    }`}
                                >
                                    Matching: {CATEGORY_LABELS[sectionPickerTarget.category]} (5)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setScopeTab('all');
                                        setCategoryFilter('all');
                                    }}
                                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                        scopeTab === 'all'
                                            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                            : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                                    }`}
                                >
                                    All Sections (20)
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center gap-1.5">
                                {(['all', 'hero', 'features', 'showcase', 'cta'] as const).map(
                                    (cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setCategoryFilter(cat)}
                                            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                                                categoryFilter === cat
                                                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                                    : 'border-zinc-300 bg-white text-zinc-600 hover:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300'
                                            }`}
                                        >
                                            {cat === 'all' ? 'All Types' : CATEGORY_LABELS[cat]}
                                        </button>
                                    )
                                )}
                            </div>
                        )}

                        {isSwap && scopeTab === 'all' && (
                            <div className="flex flex-wrap items-center gap-1.5">
                                {(['all', 'hero', 'features', 'showcase', 'cta'] as const).map(
                                    (cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setCategoryFilter(cat)}
                                            className={`rounded-md border px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition ${
                                                categoryFilter === cat
                                                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                                    : 'border-zinc-300 bg-white text-zinc-600 hover:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300'
                                            }`}
                                        >
                                            {cat === 'all' ? 'All' : CATEGORY_LABELS[cat]}
                                        </button>
                                    )
                                )}
                            </div>
                        )}
                    </div>

                    {/* Template Filter Pills */}
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                            Template:
                        </span>
                        <button
                            type="button"
                            onClick={() => setTemplateFilter('all')}
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
                                templateFilter === 'all'
                                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                    : 'bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300'
                            }`}
                        >
                            All 5
                        </button>
                        {TEMPLATES.map((tpl) => (
                            <button
                                key={tpl.id}
                                type="button"
                                onClick={() => setTemplateFilter(tpl.id)}
                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition ${
                                    templateFilter === tpl.id
                                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                                        : 'bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300'
                                }`}
                            >
                                {tpl.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid of Section Choices */}
                <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredSections.map((def) => {
                        const isCurrent =
                            isSwap && sectionPickerTarget.currentDefinitionId === def.id;
                        return (
                            <button
                                key={def.id}
                                type="button"
                                onClick={() => handleChoose(def.id)}
                                className={`group flex flex-col rounded-xl border-2 p-3 text-left transition-all ${
                                    isCurrent
                                        ? 'border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900'
                                        : 'border-zinc-200 bg-white hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-200'
                                }`}
                            >
                                <div className="mb-2.5 h-24 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                                    <SectionMiniDiagram definitionId={def.id} />
                                </div>

                                <div className="mb-1 flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                        {CATEGORY_LABELS[def.category]} · {def.templateName}
                                    </span>
                                    {isCurrent && (
                                        <span className="inline-flex items-center gap-0.5 rounded-full bg-zinc-900 px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                                            <Check className="h-2.5 w-2.5" />
                                            Current
                                        </span>
                                    )}
                                </div>

                                <div className="text-sm font-bold text-zinc-950 dark:text-white">
                                    {def.name}
                                </div>
                                <p className="mt-1 flex-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    {def.description}
                                </p>

                                <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                                    <span>{def.textFields.length} text fields</span>
                                    <span className="inline-flex items-center gap-1">
                                        <ImageIcon className="h-3 w-3" />
                                        {def.imageFields.length}{' '}
                                        {def.imageFields.length === 1 ? 'image' : 'images'}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
