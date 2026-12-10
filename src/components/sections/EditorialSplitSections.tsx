import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { SectionComponentProps } from './ClassicSaasSections';
import { EditableText } from '../wireframe/EditableText';
import { EditableImage } from '../wireframe/EditableImage';

export const HeroEditorialSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    return (
        <section className="border-b border-zinc-300 bg-[#FAFAF9] px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 lg:py-28">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-6 inline-block border-b border-zinc-400 pb-1 font-mono text-xs uppercase tracking-[0.2em] text-zinc-600 dark:border-zinc-600 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h1"
                        interactive={interactive}
                        className="mb-8 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="subheadline"
                        as="p"
                        interactive={interactive}
                        className="mb-10 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
                    />

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center gap-2 border border-zinc-900 bg-zinc-900 px-6 py-3 font-mono text-xs uppercase tracking-widest text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaPrimary"
                                interactive={interactive}
                            />
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </div>
                        <div className="inline-flex items-center border border-zinc-400 px-6 py-3 font-mono text-xs uppercase tracking-widest text-zinc-800 dark:border-zinc-700 dark:text-zinc-200">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaSecondary"
                                interactive={interactive}
                            />
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5">
                    <div className="border border-zinc-300 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                        <EditableImage
                            instance={instance}
                            fieldKey="heroImage"
                            interactive={interactive}
                            className="aspect-[4/5]"
                            roundedClass="rounded-none"
                        />
                        <div className="mt-3 flex items-center justify-between border-t border-zinc-200 pt-3 dark:border-zinc-800">
                            <EditableText
                                instance={instance}
                                fieldKey="captionTitle"
                                as="span"
                                interactive={interactive}
                                className="font-serif text-sm text-zinc-900 dark:text-zinc-100"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey="captionMeta"
                                as="span"
                                interactive={interactive}
                                className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const FeaturesEditorialSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const rows = [
        { num: '01', title: 'row1Title', body: 'row1Body' },
        { num: '02', title: 'row2Title', body: 'row2Body' },
        { num: '03', title: 'row3Title', body: 'row3Body' },
        { num: '04', title: 'row4Title', body: 'row4Body' },
    ];

    return (
        <section className="border-b border-zinc-300 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <div className="mb-14 grid grid-cols-1 gap-6 border-b border-zinc-900 pb-8 dark:border-zinc-200 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <EditableText
                            instance={instance}
                            fieldKey="eyebrow"
                            as="p"
                            interactive={interactive}
                            className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400"
                        />
                    </div>
                    <div className="md:col-span-8">
                        <EditableText
                            instance={instance}
                            fieldKey="headline"
                            as="h2"
                            interactive={interactive}
                            className="font-serif text-3xl leading-snug text-zinc-950 dark:text-white sm:text-4xl"
                        />
                    </div>
                </div>

                <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {rows.map((row) => (
                        <div
                            key={row.num}
                            className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
                        >
                            <div className="font-mono text-xs text-zinc-400 md:col-span-2">
                                {row.num}
                            </div>
                            <div className="md:col-span-4">
                                <EditableText
                                    instance={instance}
                                    fieldKey={row.title}
                                    as="h3"
                                    interactive={interactive}
                                    className="font-serif text-xl text-zinc-950 dark:text-white"
                                />
                            </div>
                            <div className="md:col-span-6">
                                <EditableText
                                    instance={instance}
                                    fieldKey={row.body}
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

export const ShowcaseEditorialSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    return (
        <section className="border-b border-zinc-300 bg-[#FAFAF9] px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 max-w-2xl">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="font-serif text-3xl text-zinc-950 dark:text-white sm:text-4xl"
                    />
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <div className="border border-zinc-300 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                            <EditableImage
                                instance={instance}
                                fieldKey="primaryImage"
                                interactive={interactive}
                                className="aspect-[16/10]"
                                roundedClass="rounded-none"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                        <div className="border border-zinc-900 bg-white p-7 dark:border-zinc-200 dark:bg-zinc-900">
                            <EditableText
                                instance={instance}
                                fieldKey="quote"
                                as="p"
                                interactive={interactive}
                                className="mb-4 font-serif text-xl italic leading-relaxed text-zinc-900 dark:text-zinc-100"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey="quoteAuthor"
                                as="span"
                                interactive={interactive}
                                className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            />
                        </div>

                        <div className="border border-zinc-300 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
                            <EditableImage
                                instance={instance}
                                fieldKey="secondaryImage"
                                interactive={interactive}
                                className="aspect-[4/3]"
                                roundedClass="rounded-none"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey="sideNote"
                                as="p"
                                interactive={interactive}
                                className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export const CtaEditorialSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="border-b border-zinc-300 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 border-y border-zinc-900 py-14 dark:border-zinc-200 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="font-serif text-3xl leading-tight text-zinc-950 dark:text-white sm:text-5xl"
                    />
                </div>

                <div className="lg:col-span-5">
                    <EditableText
                        instance={instance}
                        fieldKey="subheadline"
                        as="p"
                        interactive={interactive}
                        className="mb-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                    />
                    <div className="mb-4 inline-flex items-center gap-2 border border-zinc-900 bg-zinc-900 px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                        <EditableText
                            instance={instance}
                            fieldKey="ctaPrimary"
                            interactive={interactive}
                        />
                        <ArrowUpRight className="h-4 w-4" />
                    </div>
                    <EditableText
                        instance={instance}
                        fieldKey="footnote"
                        as="p"
                        interactive={interactive}
                        className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400"
                    />
                </div>
            </div>
        </section>
    );
};
