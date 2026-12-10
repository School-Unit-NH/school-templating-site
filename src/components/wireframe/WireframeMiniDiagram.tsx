import React from 'react';
import type { TemplateId } from '../../types';
import { TEMPLATE_MAP } from '../../data/templates';

export const SectionMiniDiagram: React.FC<{ definitionId: string }> = ({ definitionId }) => {
    switch (definitionId) {
        case 'hero-classic':
            return (
                <div className="flex h-full flex-col items-center justify-center gap-1.5 p-2.5">
                    <div className="h-1.5 w-10 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <div className="h-2.5 w-3/4 rounded bg-zinc-800 dark:bg-zinc-200" />
                    <div className="h-1.5 w-1/2 rounded bg-zinc-300 dark:bg-zinc-700" />
                    <div className="mt-1 h-9 w-5/6 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                </div>
            );
        case 'features-classic':
            return (
                <div className="flex h-full flex-col justify-center gap-2 p-2.5">
                    <div className="mx-auto h-2 w-1/2 rounded bg-zinc-700 dark:bg-zinc-300" />
                    <div className="grid grid-cols-3 gap-1.5">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="h-10 rounded border border-zinc-300 bg-zinc-50 p-1 dark:border-zinc-700 dark:bg-zinc-800/80"
                            >
                                <div className="h-1.5 w-4 rounded bg-zinc-400 dark:bg-zinc-600" />
                                <div className="mt-1.5 h-1.5 w-full rounded bg-zinc-700 dark:bg-zinc-300" />
                            </div>
                        ))}
                    </div>
                </div>
            );
        case 'showcase-classic':
            return (
                <div className="grid h-full grid-cols-2 items-center gap-2 p-2.5">
                    <div className="h-12 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                    <div className="space-y-1.5">
                        <div className="h-2 w-4/5 rounded bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-1.5 w-full rounded bg-zinc-300 dark:bg-zinc-700" />
                        <div className="h-1.5 w-3/4 rounded bg-zinc-300 dark:bg-zinc-700" />
                    </div>
                </div>
            );
        case 'cta-classic':
            return (
                <div className="flex h-full flex-col justify-center gap-1.5 p-2.5">
                    <div className="grid grid-cols-3 gap-1">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="h-4 rounded border border-zinc-300 dark:border-zinc-700" />
                        ))}
                    </div>
                    <div className="flex h-9 flex-col items-center justify-center gap-1 rounded border border-zinc-800 bg-zinc-100 dark:border-zinc-300 dark:bg-zinc-800">
                        <div className="h-1.5 w-1/2 rounded bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-2.5 w-10 rounded bg-zinc-900 dark:bg-zinc-100" />
                    </div>
                </div>
            );
        case 'hero-editorial':
            return (
                <div className="grid h-full grid-cols-2 items-center gap-2 p-2.5">
                    <div className="space-y-1.5">
                        <div className="h-1 w-8 bg-zinc-400 dark:bg-zinc-600" />
                        <div className="h-2.5 w-full bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-2.5 w-4/5 bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-2.5 w-10 border border-zinc-800 dark:border-zinc-300" />
                    </div>
                    <div className="h-14 border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                </div>
            );
        case 'features-editorial':
            return (
                <div className="flex h-full flex-col justify-center gap-1.5 p-2.5">
                    {[0, 1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between border-b border-zinc-300 pb-1 dark:border-zinc-700"
                        >
                            <div className="h-1.5 w-1/3 bg-zinc-800 dark:bg-zinc-200" />
                            <div className="h-1.5 w-1/2 bg-zinc-300 dark:bg-zinc-700" />
                        </div>
                    ))}
                </div>
            );
        case 'showcase-editorial':
            return (
                <div className="grid h-full grid-cols-3 items-center gap-1.5 p-2.5">
                    <div className="col-span-2 h-14 border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                    <div className="flex h-14 flex-col gap-1.5">
                        <div className="h-6 border border-zinc-800 bg-white dark:border-zinc-300 dark:bg-zinc-900" />
                        <div className="flex-1 border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                    </div>
                </div>
            );
        case 'cta-editorial':
            return (
                <div className="flex h-full items-center justify-between gap-2 border-y border-zinc-400 p-2.5 dark:border-zinc-600">
                    <div className="w-3/5 space-y-1">
                        <div className="h-2.5 w-full bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-2.5 w-2/3 bg-zinc-800 dark:bg-zinc-200" />
                    </div>
                    <div className="h-5 w-12 bg-zinc-900 dark:bg-zinc-100" />
                </div>
            );
        case 'hero-bento':
            return (
                <div className="flex h-full flex-col gap-1.5 p-2.5">
                    <div className="h-2 w-2/3 rounded bg-zinc-800 dark:bg-zinc-200" />
                    <div className="grid flex-1 grid-cols-3 gap-1.5">
                        <div className="col-span-2 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                        <div className="flex flex-col gap-1.5">
                            <div className="flex-1 rounded border border-zinc-300 dark:border-zinc-700" />
                            <div className="flex-1 rounded border border-zinc-300 dark:border-zinc-700" />
                        </div>
                    </div>
                </div>
            );
        case 'features-bento':
            return (
                <div className="grid h-full grid-cols-3 grid-rows-2 gap-1.5 p-2.5">
                    <div className="col-span-2 row-span-1 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                    <div className="rounded border border-zinc-300 dark:border-zinc-700" />
                    <div className="rounded border border-zinc-300 dark:border-zinc-700" />
                    <div className="col-span-2 rounded border border-zinc-300 dark:border-zinc-700" />
                </div>
            );
        case 'showcase-bento':
            return (
                <div className="flex h-full flex-col gap-1.5 p-2.5">
                    <div className="grid grid-cols-3 gap-1">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="h-5 rounded border border-zinc-300 dark:border-zinc-700" />
                        ))}
                    </div>
                    <div className="flex-1 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                </div>
            );
        case 'cta-bento':
            return (
                <div className="grid h-full grid-cols-2 gap-1.5 p-2.5">
                    <div className="space-y-1 rounded border border-zinc-300 p-1.5 dark:border-zinc-700">
                        <div className="h-1.5 w-3/4 rounded bg-zinc-700 dark:bg-zinc-300" />
                        <div className="h-1 w-full rounded bg-zinc-300 dark:bg-zinc-700" />
                        <div className="h-1 w-5/6 rounded bg-zinc-300 dark:bg-zinc-700" />
                    </div>
                    <div className="flex flex-col items-start justify-end rounded border border-zinc-800 bg-zinc-100 p-1.5 dark:border-zinc-300 dark:bg-zinc-800">
                        <div className="h-3 w-10 rounded bg-zinc-900 dark:bg-zinc-100" />
                    </div>
                </div>
            );
        case 'hero-showcase':
            return (
                <div className="flex h-full flex-col gap-1.5 p-2.5">
                    <div className="flex justify-between">
                        <div className="h-2 w-1/2 rounded bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-2.5 w-8 rounded bg-zinc-900 dark:bg-zinc-100" />
                    </div>
                    <div className="flex-1 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                </div>
            );
        case 'features-showcase':
            return (
                <div className="grid h-full grid-cols-2 grid-rows-2 gap-1.5 p-2.5">
                    {[0, 1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800"
                        />
                    ))}
                </div>
            );
        case 'showcase-showcase':
            return (
                <div className="grid h-full grid-cols-3 gap-1.5 p-2.5">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="flex flex-col gap-1">
                            <div className="flex-1 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                            <div className="h-1.5 w-3/4 rounded bg-zinc-400 dark:bg-zinc-600" />
                        </div>
                    ))}
                </div>
            );
        case 'cta-showcase':
            return (
                <div className="grid h-full grid-cols-2 items-center gap-2 p-2.5">
                    <div className="space-y-1.5">
                        <div className="h-2 w-4/5 rounded bg-zinc-800 dark:bg-zinc-200" />
                        <div className="h-3 w-12 rounded bg-zinc-900 dark:bg-zinc-100" />
                    </div>
                    <div className="h-12 rounded border border-dashed border-zinc-400 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800" />
                </div>
            );
        case 'hero-minimal':
            return (
                <div className="flex h-full flex-col justify-between border border-zinc-900 p-2 dark:border-zinc-200">
                    <div className="space-y-1">
                        <div className="h-3 w-5/6 bg-zinc-900 dark:bg-zinc-100" />
                        <div className="h-3 w-3/4 bg-zinc-900 dark:bg-zinc-100" />
                    </div>
                    <div className="grid grid-cols-3 gap-1 border-t border-zinc-900 pt-1 dark:border-zinc-200">
                        <div className="h-4 bg-zinc-200 dark:bg-zinc-700" />
                        <div className="h-4 border border-dashed border-zinc-500" />
                        <div className="h-4 bg-zinc-900 dark:bg-zinc-100" />
                    </div>
                </div>
            );
        case 'features-minimal':
            return (
                <div className="grid h-full grid-cols-4 border border-zinc-900 dark:border-zinc-200">
                    {[0, 1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="flex flex-col justify-between border-r border-zinc-900 p-1.5 last:border-r-0 dark:border-zinc-200"
                        >
                            <div className="h-2.5 w-3 bg-zinc-900 dark:bg-zinc-100" />
                            <div className="h-1.5 w-full bg-zinc-400 dark:bg-zinc-600" />
                        </div>
                    ))}
                </div>
            );
        case 'showcase-minimal':
            return (
                <div className="flex h-full flex-col gap-1.5 p-2">
                    <div className="h-3 w-full bg-zinc-900 dark:bg-zinc-100" />
                    <div className="grid flex-1 grid-cols-3 gap-1.5">
                        <div className="col-span-2 border-2 border-dashed border-zinc-500 bg-zinc-100 dark:bg-zinc-800" />
                        <div className="border-2 border-zinc-900 dark:border-zinc-200" />
                    </div>
                </div>
            );
        case 'cta-minimal':
            return (
                <div className="flex h-full items-center justify-between bg-zinc-900 px-3 dark:bg-zinc-100">
                    <div className="h-3 w-3/5 bg-white dark:bg-zinc-900" />
                    <div className="h-5 w-12 border border-white bg-zinc-800 dark:border-zinc-900 dark:bg-zinc-200" />
                </div>
            );
        default:
            return (
                <div className="flex h-full items-center justify-center p-2">
                    <div className="h-8 w-full rounded border border-dashed border-zinc-400" />
                </div>
            );
    }
};

export const TemplateMiniDiagram: React.FC<{ templateId: TemplateId }> = ({ templateId }) => {
    const template = TEMPLATE_MAP[templateId];
    return (
        <div className="flex flex-col gap-1 rounded-lg border border-zinc-200 bg-white p-1.5 dark:border-zinc-800 dark:bg-zinc-950">
            {template.sectionIds.map((sectionId) => (
                <div
                    key={sectionId}
                    className="h-12 overflow-hidden rounded border border-zinc-200/80 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                    <SectionMiniDiagram definitionId={sectionId} />
                </div>
            ))}
        </div>
    );
};
