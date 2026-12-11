import React from 'react';
import { ArrowRight, CheckSquare } from 'lucide-react';
import type { SectionComponentProps } from './ClassicSaasSections';
import { EditableText } from '../wireframe/EditableText';
import { EditableImage } from '../wireframe/EditableImage';

export const HeroBentoSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="wireframe-dot-bg border-b border-zinc-200 bg-zinc-50 px-6 py-16 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 lg:py-24">
            <div className="mx-auto max-w-6xl space-y-6">
                <div className="flex flex-col justify-between gap-6 rounded-2xl border border-zinc-300 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900 lg:flex-row lg:items-end">
                    <div className="max-w-2xl">
                        <EditableText
                            instance={instance}
                            fieldKey="badge"
                            as="span"
                            interactive={interactive}
                            className="mb-4 inline-block rounded border border-zinc-300 bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                        />
                        <EditableText
                            instance={instance}
                            fieldKey="headline"
                            as="h1"
                            interactive={interactive}
                            className="mb-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl"
                        />
                        <EditableText
                            instance={instance}
                            fieldKey="subheadline"
                            as="p"
                            interactive={interactive}
                            className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
                        />
                    </div>
                    <div className="shrink-0">
                        <div className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white dark:bg-zinc-100 dark:text-zinc-950">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaPrimary"
                                interactive={interactive}
                            />
                            <ArrowRight className="h-4 w-4" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="rounded-2xl border border-zinc-300 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 lg:col-span-8">
                        <EditableImage
                            instance={instance}
                            fieldKey="heroImage"
                            interactive={interactive}
                            className="aspect-[16/10]"
                            roundedClass="rounded-xl"
                        />
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
                        <div className="flex flex-col justify-between rounded-2xl border border-zinc-300 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                                TILE / 01
                            </span>
                            <div className="mt-6">
                                <EditableText
                                    instance={instance}
                                    fieldKey="tile1Metric"
                                    as="div"
                                    interactive={interactive}
                                    className="font-mono text-4xl font-bold text-zinc-950 dark:text-white"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey="tile1Label"
                                    as="p"
                                    interactive={interactive}
                                    className="mt-2 text-sm text-zinc-600 dark:text-zinc-400"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col justify-between rounded-2xl border border-zinc-300 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                                TILE / 02
                            </span>
                            <div className="mt-6">
                                <EditableText
                                    instance={instance}
                                    fieldKey="tile2Metric"
                                    as="div"
                                    interactive={interactive}
                                    className="font-mono text-4xl font-bold text-zinc-950 dark:text-white"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey="tile2Label"
                                    as="p"
                                    interactive={interactive}
                                    className="mt-2 text-sm text-zinc-600 dark:text-zinc-400"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const FeaturesBentoSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const specs = [
        { tag: 'spec1Tag', title: 'spec1Title', body: 'spec1Body' },
        { tag: 'spec2Tag', title: 'spec2Title', body: 'spec2Body' },
        { tag: 'spec3Tag', title: 'spec3Title', body: 'spec3Body' },
    ];

    return (
        <section className="border-b border-zinc-200 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 lg:col-span-7">
                        <EditableImage
                            instance={instance}
                            fieldKey="featuredImage"
                            interactive={interactive}
                            className="mb-5 aspect-[16/9]"
                            roundedClass="rounded-xl"
                        />
                        <EditableText
                            instance={instance}
                            fieldKey="featuredTitle"
                            as="h3"
                            interactive={interactive}
                            className="mb-2 text-xl font-bold text-zinc-950 dark:text-white"
                        />
                        <EditableText
                            instance={instance}
                            fieldKey="featuredBody"
                            as="p"
                            interactive={interactive}
                            className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        />
                    </div>

                    <div className="flex flex-col gap-5 lg:col-span-5">
                        {specs.map((spec) => (
                            <div
                                key={spec.tag}
                                className="flex-1 rounded-2xl border border-zinc-300 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                            >
                                <EditableText
                                    instance={instance}
                                    fieldKey={spec.tag}
                                    as="span"
                                    interactive={interactive}
                                    className="mb-2 inline-block font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey={spec.title}
                                    as="h3"
                                    interactive={interactive}
                                    className="mb-1.5 block text-lg font-bold text-zinc-950 dark:text-white"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey={spec.body}
                                    as="p"
                                    interactive={interactive}
                                    className="text-sm text-zinc-600 dark:text-zinc-400"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export const ShowcaseBentoSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const steps = [
        { num: '01', title: 'step1Title', body: 'step1Body' },
        { num: '02', title: 'step2Title', body: 'step2Body' },
        { num: '03', title: 'step3Title', body: 'step3Body' },
    ];

    return (
        <section className="wireframe-grid-bg border-b border-zinc-200 bg-zinc-50 px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl space-y-8">
                <div className="max-w-2xl">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {steps.map((step) => (
                        <div
                            key={step.num}
                            className="rounded-2xl border border-zinc-300 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-900 font-mono text-xs font-bold text-zinc-900 dark:border-zinc-200 dark:text-zinc-100">
                                {step.num}
                            </div>
                            <EditableText
                                instance={instance}
                                fieldKey={step.title}
                                as="h3"
                                interactive={interactive}
                                className="mb-2 block text-lg font-bold text-zinc-950 dark:text-white"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey={step.body}
                                as="p"
                                interactive={interactive}
                                className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                            />
                        </div>
                    ))}
                </div>

                <div className="rounded-2xl border border-zinc-300 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
                    <EditableImage
                        instance={instance}
                        fieldKey="diagramImage"
                        interactive={interactive}
                        className="aspect-[21/9]"
                        roundedClass="rounded-xl"
                    />
                </div>
            </div>
        </section>
    );
};

export const CtaBentoSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    const items = ['item1', 'item2', 'item3'];

    return (
        <section className="border-b border-zinc-200 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-8 dark:border-zinc-800 dark:bg-zinc-900 lg:col-span-7">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="listTitle"
                        as="h2"
                        interactive={interactive}
                        className="mb-6 text-2xl font-bold text-zinc-950 dark:text-white sm:text-3xl"
                    />
                    <ul className="space-y-3">
                        {items.map((key) => (
                            <li
                                key={key}
                                className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950"
                            >
                                <CheckSquare className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-300" />
                                <EditableText
                                    instance={instance}
                                    fieldKey={key}
                                    as="span"
                                    interactive={interactive}
                                    className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
                                />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border-2 border-zinc-900 bg-white p-8 dark:border-zinc-200 dark:bg-zinc-900 lg:col-span-5">
                    <div>
                        <EditableText
                            instance={instance}
                            fieldKey="ctaTitle"
                            as="h3"
                            interactive={interactive}
                            className="mb-3 text-2xl font-bold text-zinc-950 dark:text-white"
                        />
                        <EditableText
                            instance={instance}
                            fieldKey="ctaBody"
                            as="p"
                            interactive={interactive}
                            className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        />
                    </div>
                    <div className="mt-8">
                        <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white dark:bg-zinc-100 dark:text-zinc-950">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaPrimary"
                                interactive={interactive}
                            />
                            <ArrowRight className="h-4 w-4" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
