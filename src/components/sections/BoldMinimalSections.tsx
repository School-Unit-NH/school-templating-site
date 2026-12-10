import React from 'react';
import type { SectionComponentProps } from './ClassicSaasSections';
import { EditableText } from '../wireframe/EditableText';
import { EditableImage } from '../wireframe/EditableImage';

export const HeroMinimalSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="wireframe-grid-bg border-b-2 border-zinc-900 bg-white px-6 py-16 text-zinc-950 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 lg:py-24">
            <div className="mx-auto max-w-6xl border-2 border-zinc-900 bg-white dark:border-zinc-200 dark:bg-zinc-950">
                <div className="border-b-2 border-zinc-900 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.2em] dark:border-zinc-200">
                    <EditableText
                        instance={instance}
                        fieldKey="indexCode"
                        interactive={interactive}
                    />
                </div>

                <div className="px-6 py-12 sm:px-10 sm:py-16">
                    <EditableText
                        instance={instance}
                        fieldKey="headlineLine1"
                        as="h1"
                        interactive={interactive}
                        className="block text-5xl font-black uppercase leading-[0.95] tracking-tighter text-zinc-950 dark:text-white sm:text-7xl lg:text-8xl"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headlineLine2"
                        as="div"
                        interactive={interactive}
                        className="mt-2 block text-5xl font-black uppercase leading-[0.95] tracking-tighter text-zinc-400 dark:text-zinc-500 sm:text-7xl lg:text-8xl"
                    />
                </div>

                <div className="grid grid-cols-1 border-t-2 border-zinc-900 dark:border-zinc-200 md:grid-cols-12">
                    <div className="border-b-2 border-zinc-900 p-6 dark:border-zinc-200 md:col-span-5 md:border-b-0 md:border-r-2">
                        <EditableText
                            instance={instance}
                            fieldKey="tagline"
                            as="p"
                            interactive={interactive}
                            className="text-sm font-medium leading-relaxed text-zinc-700 dark:text-zinc-300"
                        />
                    </div>
                    <div className="border-b-2 border-zinc-900 p-4 dark:border-zinc-200 md:col-span-4 md:border-b-0 md:border-r-2">
                        <EditableImage
                            instance={instance}
                            fieldKey="heroThumb"
                            interactive={interactive}
                            className="aspect-[16/10]"
                            roundedClass="rounded-none"
                        />
                    </div>
                    <div className="flex items-center justify-center bg-zinc-950 p-6 text-white dark:bg-zinc-100 dark:text-zinc-950 md:col-span-3">
                        <EditableText
                            instance={instance}
                            fieldKey="ctaPrimary"
                            as="span"
                            interactive={interactive}
                            className="font-mono text-sm font-bold uppercase tracking-widest"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export const FeaturesMinimalSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const cols = [
        { num: 'col1Num', title: 'col1Title', body: 'col1Body' },
        { num: 'col2Num', title: 'col2Title', body: 'col2Body' },
        { num: 'col3Num', title: 'col3Title', body: 'col3Body' },
        { num: 'col4Num', title: 'col4Title', body: 'col4Body' },
    ];

    return (
        <section className="border-b-2 border-zinc-900 bg-white px-6 py-20 text-zinc-950 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <EditableText
                    instance={instance}
                    fieldKey="eyebrow"
                    as="p"
                    interactive={interactive}
                    className="mb-6 inline-block font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400"
                />
                <div className="grid grid-cols-1 border-2 border-zinc-900 dark:border-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
                    {cols.map((col, idx) => (
                        <div
                            key={col.num}
                            className={`flex flex-col justify-between p-7 ${
                                idx < 3
                                    ? 'border-b-2 border-zinc-900 dark:border-zinc-200 lg:border-b-0 lg:border-r-2'
                                    : ''
                            }`}
                        >
                            <EditableText
                                instance={instance}
                                fieldKey={col.num}
                                as="div"
                                interactive={interactive}
                                className="mb-10 font-mono text-4xl font-black text-zinc-950 dark:text-white"
                            />
                            <div>
                                <EditableText
                                    instance={instance}
                                    fieldKey={col.title}
                                    as="h3"
                                    interactive={interactive}
                                    className="mb-2 block font-mono text-base font-bold uppercase tracking-wide text-zinc-950 dark:text-white"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey={col.body}
                                    as="p"
                                    interactive={interactive}
                                    className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const ShowcaseMinimalSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    return (
        <section className="border-b-2 border-zinc-900 bg-zinc-50 px-6 py-20 text-zinc-950 dark:border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl space-y-10">
                <div>
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="statement"
                        as="h2"
                        interactive={interactive}
                        className="max-w-4xl text-3xl font-black leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-5xl"
                    />
                </div>

                <div className="grid grid-cols-1 border-2 border-zinc-900 bg-white dark:border-zinc-200 dark:bg-zinc-900 lg:grid-cols-12">
                    <div className="border-b-2 border-zinc-900 p-4 dark:border-zinc-200 lg:col-span-8 lg:border-b-0 lg:border-r-2">
                        <EditableImage
                            instance={instance}
                            fieldKey="showcaseImage"
                            interactive={interactive}
                            className="aspect-[16/10]"
                            roundedClass="rounded-none"
                        />
                    </div>
                    <div className="flex flex-col justify-between p-7 lg:col-span-4">
                        <div>
                            <EditableText
                                instance={instance}
                                fieldKey="noteTitle"
                                as="h3"
                                interactive={interactive}
                                className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-zinc-100"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey="noteBody"
                                as="p"
                                interactive={interactive}
                                className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                            />
                        </div>
                        <div className="mt-8 border-t border-zinc-300 pt-4 dark:border-zinc-700">
                            <EditableText
                                instance={instance}
                                fieldKey="noteFooter"
                                as="span"
                                interactive={interactive}
                                className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const CtaMinimalSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="border-b-2 border-zinc-900 bg-zinc-950 px-6 py-20 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-3xl">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="text-4xl font-black uppercase leading-none tracking-tighter sm:text-6xl"
                    />
                </div>
                <div className="shrink-0 border-2 border-white px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-white dark:border-zinc-950 dark:text-zinc-950">
                    <EditableText
                        instance={instance}
                        fieldKey="ctaPrimary"
                        interactive={interactive}
                    />
                </div>
            </div>
        </section>
    );
};
