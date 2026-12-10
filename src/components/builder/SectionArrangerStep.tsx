import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Copy,
    GripVertical,
    Maximize2,
    Minimize2,
    Plus,
    Repeat2,
    Trash2,
} from 'lucide-react';
import { CATEGORY_LABELS, SECTION_DEFINITION_MAP } from '../../data/templates';
import { useBuilder } from '../../contexts/BuilderContext';
import { SectionRenderer } from '../sections/SectionRenderer';

const DESKTOP_CANVAS_WIDTH = 1280;

export const SectionArrangerStep: React.FC = () => {
    const {
        project,
        setStep,
        moveSection,
        openSectionPicker,
        duplicateSection,
        deleteSection,
    } = useBuilder();

    const [fullView, setFullView] = useState(false);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

    // Measurement refs for Fit-Whole-Page mode
    const fitViewportRef = useRef<HTMLDivElement>(null);
    const sectionContentRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const [viewportSize, setViewportSize] = useState({ width: 1100, height: 680 });
    const [naturalHeights, setNaturalHeights] = useState<Record<string, number>>({});

    useLayoutEffect(() => {
        if (fullView) return;
        const vp = fitViewportRef.current;
        if (!vp) return;

        const measureAll = () => {
            setViewportSize({
                width: vp.clientWidth,
                height: vp.clientHeight,
            });
            const nextHeights: Record<string, number> = {};
            for (const sec of project.sections) {
                const el = sectionContentRefs.current[sec.instanceId];
                if (el && el.scrollHeight > 0) {
                    nextHeights[sec.instanceId] = el.scrollHeight;
                }
            }
            setNaturalHeights((prev) => {
                const keys = Object.keys(nextHeights);
                if (
                    keys.length === Object.keys(prev).length &&
                    keys.every((k) => prev[k] === nextHeights[k])
                ) {
                    return prev;
                }
                return nextHeights;
            });
        };

        measureAll();
        const ro = new ResizeObserver(measureAll);
        ro.observe(vp);
        for (const sec of project.sections) {
            const el = sectionContentRefs.current[sec.instanceId];
            if (el) ro.observe(el);
        }
        return () => ro.disconnect();
    }, [fullView, project.sections]);

    useEffect(() => {
        if (fullView) return;
        const timer = window.setTimeout(() => {
            const nextHeights: Record<string, number> = {};
            for (const sec of project.sections) {
                const el = sectionContentRefs.current[sec.instanceId];
                if (el && el.scrollHeight > 0) {
                    nextHeights[sec.instanceId] = el.scrollHeight;
                }
            }
            if (Object.keys(nextHeights).length > 0) {
                setNaturalHeights(nextHeights);
            }
        }, 60);
        return () => window.clearTimeout(timer);
    }, [fullView, project.sections]);

    const handleDragStart = (index: number, e: React.DragEvent) => {
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(index));
    };

    const handleDragOver = (index: number, e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (dragOverIndex !== index) {
            setDragOverIndex(index);
        }
    };

    const handleDrop = (targetIndex: number, e: React.DragEvent) => {
        e.preventDefault();
        if (draggedIndex !== null && draggedIndex !== targetIndex) {
            moveSection(draggedIndex, targetIndex);
        }
        setDraggedIndex(null);
        setDragOverIndex(null);
    };

    const handleDragEnd = () => {
        setDraggedIndex(null);
        setDragOverIndex(null);
    };

    // Compute uniform scale for Fit-Whole-Page mode so all sections stay proportional & fit viewport
    const totalNaturalHeight = project.sections.reduce(
        (sum, sec) => sum + (naturalHeights[sec.instanceId] ?? 650),
        0
    );
    const sideRailsWidth = viewportSize.width >= 768 ? 380 : 48;
    const availCanvasW = Math.max(240, viewportSize.width - sideRailsWidth);
    const availCanvasH = Math.max(260, viewportSize.height - 64);
    const fitScale = Math.max(
        0.13,
        Math.min(
            availCanvasW / DESKTOP_CANVAS_WIDTH,
            availCanvasH / Math.max(totalNaturalHeight, 1),
            0.7
        )
    );
    const scaledCanvasWidth = Math.round(DESKTOP_CANVAS_WIDTH * fitScale);

    return (
        <div
            className={`min-h-[calc(100vh-57px)] bg-zinc-100/80 dark:bg-zinc-950 ${
                fullView ? 'pb-20' : ''
            }`}
        >
            {/* Compact Step 2 Bar */}
            <div className="border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950 sm:px-6">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setStep('template')}
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Templates</span>
                        </button>
                        <div className="hidden sm:block">
                            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                Rearrange &amp; Swap Sections
                            </span>
                            <span className="ml-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                                Drag or use arrows · Swap any block from all 5 templates
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() =>
                                openSectionPicker({
                                    mode: 'insert',
                                    insertAtIndex: project.sections.length,
                                })
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add Section</span>
                        </button>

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
                            onClick={() => setStep('edit')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                            <span>Next: Edit Content</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* FIT WHOLE PAGE MODE (Default) */}
            {!fullView && (
                <div
                    ref={fitViewportRef}
                    className="flex h-[calc(100vh-124px)] min-h-[520px] w-full flex-col items-center justify-center overflow-auto px-4 py-4"
                >
                    <div className="flex flex-col items-center">
                        {project.sections.map((section, index) => {
                            const def = SECTION_DEFINITION_MAP[section.definitionId];
                            const naturalH = naturalHeights[section.instanceId] ?? 650;
                            const scaledH = Math.max(48, Math.round(naturalH * fitScale));
                            const isDragged = draggedIndex === index;
                            const isDropTarget =
                                dragOverIndex === index && draggedIndex !== index;
                            const isFirst = index === 0;
                            const isLast = index === project.sections.length - 1;

                            return (
                                <div
                                    key={section.instanceId}
                                    draggable
                                    onDragStart={(e) => handleDragStart(index, e)}
                                    onDragOver={(e) => handleDragOver(index, e)}
                                    onDrop={(e) => handleDrop(index, e)}
                                    onDragEnd={handleDragEnd}
                                    className={`group flex flex-col items-center gap-2 transition-opacity md:flex-row md:gap-3 ${
                                        isDragged ? 'opacity-45' : 'opacity-100'
                                    }`}
                                >
                                    {/* Left Rail: Drag handle + Index */}
                                    <div className="hidden w-12 shrink-0 items-center justify-end gap-1 md:flex">
                                        <span
                                            title="Drag to reorder"
                                            className="cursor-grab rounded p-1 text-zinc-400 transition hover:bg-zinc-200 hover:text-zinc-800 active:cursor-grabbing dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                                        >
                                            <GripVertical className="h-4 w-4" />
                                        </span>
                                        <span className="font-mono text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    {/* Center: Live Scaled Section Slice (seamless whole-page stack) */}
                                    <div
                                        style={{
                                            width: scaledCanvasWidth,
                                            height: scaledH,
                                        }}
                                        className={`relative shrink-0 overflow-hidden border-x bg-white transition-all dark:bg-zinc-950 ${
                                            isFirst ? 'rounded-t-xl border-t' : ''
                                        } ${isLast ? 'rounded-b-xl border-b' : 'border-b border-dashed'} ${
                                            isDropTarget
                                                ? 'z-10 border-sky-500 ring-2 ring-sky-500'
                                                : 'border-zinc-300 group-hover:z-10 group-hover:border-zinc-900 dark:border-zinc-700 dark:group-hover:border-zinc-200'
                                        }`}
                                    >
                                        <div
                                            ref={(el) => {
                                                sectionContentRefs.current[section.instanceId] = el;
                                            }}
                                            style={{
                                                width: DESKTOP_CANVAS_WIDTH,
                                                transform: `scale(${fitScale})`,
                                                transformOrigin: 'top left',
                                            }}
                                            className="pointer-events-none select-none"
                                        >
                                            <SectionRenderer
                                                instance={section}
                                                interactive={false}
                                            />
                                        </div>
                                    </div>

                                    {/* Right Rail: Full-Size Crisp Controls */}
                                    <div className="flex w-full shrink-0 items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 shadow-sm transition group-hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:group-hover:border-zinc-600 md:w-[272px]">
                                        <div className="min-w-0">
                                            <div className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                                {def?.name ?? section.definitionId}
                                            </div>
                                            <div className="truncate font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                                {def ? CATEGORY_LABELS[def.category] : ''} ·{' '}
                                                {def?.templateName}
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-1">
                                            <button
                                                type="button"
                                                disabled={isFirst}
                                                onClick={() => moveSection(index, index - 1)}
                                                title="Move up"
                                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:bg-zinc-200 disabled:opacity-30 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                            >
                                                <ArrowUp className="h-3 w-3" />
                                            </button>
                                            <button
                                                type="button"
                                                disabled={isLast}
                                                onClick={() => moveSection(index, index + 1)}
                                                title="Move down"
                                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:bg-zinc-200 disabled:opacity-30 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                            >
                                                <ArrowDown className="h-3 w-3" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    openSectionPicker({
                                                        mode: 'swap',
                                                        instanceId: section.instanceId,
                                                        currentDefinitionId: section.definitionId,
                                                        category: def?.category ?? 'hero',
                                                    })
                                                }
                                                title="Swap section"
                                                className="inline-flex items-center gap-1 rounded bg-zinc-900 px-2 py-1 text-[11px] font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                                            >
                                                <Repeat2 className="h-3 w-3" />
                                                <span>Swap</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => duplicateSection(section.instanceId)}
                                                title="Duplicate"
                                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-zinc-200 bg-zinc-50 text-zinc-600 transition hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                            >
                                                <Copy className="h-3 w-3" />
                                            </button>
                                            <button
                                                type="button"
                                                disabled={project.sections.length <= 1}
                                                onClick={() => deleteSection(section.instanceId)}
                                                title="Delete"
                                                className="inline-flex h-6 w-6 items-center justify-center rounded border border-zinc-200 bg-zinc-50 text-zinc-500 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:opacity-30 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-red-900 dark:hover:text-red-400"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        <div className="mt-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            Whole-page overview ({Math.round(fitScale * 100)}% fit) · Click{' '}
                            <button
                                type="button"
                                onClick={() => setFullView(true)}
                                className="font-semibold text-zinc-800 underline underline-offset-4 dark:text-zinc-200"
                            >
                                Full View
                            </button>{' '}
                            to inspect at 100%
                        </div>
                    </div>
                </div>
            )}

            {/* FULL VIEW MODE (100% Scale Scrollable Stack) */}
            {fullView && (
                <div className="mx-auto max-w-7xl space-y-4 px-4 pt-6 sm:px-6">
                    {project.sections.map((section, index) => {
                        const def = SECTION_DEFINITION_MAP[section.definitionId];
                        const isDragged = draggedIndex === index;
                        const isDropTarget = dragOverIndex === index && draggedIndex !== index;

                        return (
                            <React.Fragment key={section.instanceId}>
                                <div
                                    draggable
                                    onDragStart={(e) => handleDragStart(index, e)}
                                    onDragOver={(e) => handleDragOver(index, e)}
                                    onDrop={(e) => handleDrop(index, e)}
                                    onDragEnd={handleDragEnd}
                                    className={`overflow-hidden rounded-2xl border-2 bg-white transition-all dark:bg-zinc-950 ${
                                        isDropTarget
                                            ? 'border-sky-500 ring-4 ring-sky-500/20'
                                            : 'border-zinc-300 dark:border-zinc-800'
                                    } ${isDragged ? 'opacity-50' : 'opacity-100'}`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                                        <div className="flex items-center gap-2.5">
                                            <span
                                                title="Drag to reorder"
                                                className="cursor-grab rounded p-1 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 active:cursor-grabbing dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                                            >
                                                <GripVertical className="h-4 w-4" />
                                            </span>
                                            <span className="font-mono text-xs font-bold text-zinc-400">
                                                0{index + 1}
                                            </span>
                                            <span className="rounded border border-zinc-300 bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                                                {def ? CATEGORY_LABELS[def.category] : 'Section'}
                                            </span>
                                            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                                {def?.name ?? section.definitionId}
                                            </span>
                                            <span className="hidden font-mono text-[11px] text-zinc-500 dark:text-zinc-400 sm:inline">
                                                · from {def?.templateName}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                disabled={index === 0}
                                                onClick={() => moveSection(index, index - 1)}
                                                title="Move section up"
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-35 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                            >
                                                <ArrowUp className="h-3.5 w-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                disabled={index === project.sections.length - 1}
                                                onClick={() => moveSection(index, index + 1)}
                                                title="Move section down"
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-35 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                            >
                                                <ArrowDown className="h-3.5 w-3.5" />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    openSectionPicker({
                                                        mode: 'swap',
                                                        instanceId: section.instanceId,
                                                        currentDefinitionId: section.definitionId,
                                                        category: def?.category ?? 'hero',
                                                    })
                                                }
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                                            >
                                                <Repeat2 className="h-3.5 w-3.5" />
                                                <span>Swap Section</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => duplicateSection(section.instanceId)}
                                                title="Duplicate section"
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                            >
                                                <Copy className="h-3.5 w-3.5" />
                                            </button>

                                            <button
                                                type="button"
                                                disabled={project.sections.length <= 1}
                                                onClick={() => deleteSection(section.instanceId)}
                                                title={
                                                    project.sections.length <= 1
                                                        ? 'Keep at least 1 section'
                                                        : 'Delete section'
                                                }
                                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 disabled:opacity-35 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-red-900 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="pointer-events-none select-none">
                                        <SectionRenderer instance={section} interactive={false} />
                                    </div>
                                </div>

                                <div className="group flex items-center justify-center py-0.5">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            openSectionPicker({
                                                mode: 'insert',
                                                insertAtIndex: index + 1,
                                            })
                                        }
                                        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-zinc-300 bg-white px-3.5 py-1 font-mono text-[11px] font-medium text-zinc-500 transition hover:border-zinc-900 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-200 dark:hover:text-white"
                                    >
                                        <Plus className="h-3 w-3" />
                                        Insert section here
                                    </button>
                                </div>
                            </React.Fragment>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
