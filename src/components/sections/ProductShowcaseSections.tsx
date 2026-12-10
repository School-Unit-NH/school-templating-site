import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { SectionComponentProps } from './ClassicSaasSections';
import { EditableText } from '../wireframe/EditableText';
import { EditableImage } from '../wireframe/EditableImage';

export const HeroShowcaseSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="border-b border-zinc-200 bg-white px-6 py-16 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 lg:py-24">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 flex items-center justify-between border-b border-zinc-200 pb-4 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    <EditableText
                        instance={instance}
                        fieldKey="brandTag"
                        interactive={interactive}
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="metaTag"
                        interactive={interactive}
                    />
                </div>

                <div className="mb-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <EditableText
                            instance={instance}
                            fieldKey="headline"
                            as="h1"
                            interactive={interactive}
                            className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-6xl"
                        />
                    </div>
                    <div className="space-y-5 lg:col-span-5">
                        <EditableText
                            instance={instance}
                            fieldKey="subheadline"
                            as="p"
                            interactive={interactive}
                            className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
                        />
                        <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaPrimary"
                                interactive={interactive}
                            />
                            <ArrowRight className="h-4 w-4" />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
                    <EditableImage
                        instance={instance}
                        fieldKey="heroImage"
                        interactive={interactive}
                        className="aspect-[16/9]"
                        roundedClass="rounded-xl"
                    />
                </div>
            </div>
        </section>
    );
};

export const FeaturesShowcaseSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const cards = [
        { img: 'card1Image', title: 'card1Title', body: 'card1Body' },
        { img: 'card2Image', title: 'card2Title', body: 'card2Body' },
        { img: 'card3Image', title: 'card3Title', body: 'card3Body' },
        { img: 'card4Image', title: 'card4Title', body: 'card4Body' },
    ];

    return (
        <section className="wireframe-dot-bg border-b border-zinc-200 bg-zinc-50 px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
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
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {cards.map((card) => (
                        <div
                            key={card.img}
                            className="rounded-2xl border border-zinc-300 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            <EditableImage
                                instance={instance}
                                fieldKey={card.img}
                                interactive={interactive}
                                className="mb-5 aspect-[16/10]"
                                roundedClass="rounded-xl"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey={card.title}
                                as="h3"
                                interactive={interactive}
                                className="mb-2 block text-lg font-bold text-zinc-950 dark:text-white"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey={card.body}
                                as="p"
                                interactive={interactive}
                                className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const ShowcaseGallerySection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const items = [
        { img: 'gallery1', tag: 'item1Tag', caption: 'item1Caption' },
        { img: 'gallery2', tag: 'item2Tag', caption: 'item2Caption' },
        { img: 'gallery3', tag: 'item3Tag', caption: 'item3Caption' },
    ];

    return (
        <section className="border-b border-zinc-200 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 text-center">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-2 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
                    />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {items.map((item) => (
                        <div
                            key={item.img}
                            className="flex flex-col rounded-2xl border border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            <EditableImage
                                instance={instance}
                                fieldKey={item.img}
                                interactive={interactive}
                                className="aspect-[4/5]"
                                roundedClass="rounded-xl"
                            />
                            <div className="px-2 pb-2 pt-4">
                                <EditableText
                                    instance={instance}
                                    fieldKey={item.tag}
                                    as="span"
                                    interactive={interactive}
                                    className="mb-1 inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey={item.caption}
                                    as="p"
                                    interactive={interactive}
                                    className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const CtaShowcaseSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="border-b border-zinc-200 bg-zinc-50 px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 rounded-3xl border border-zinc-300 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900 lg:grid-cols-12 lg:p-12">
                <div className="lg:col-span-6">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="mb-4 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="subheadline"
                        as="p"
                        interactive={interactive}
                        className="mb-8 text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
                    />
                    <div className="flex flex-wrap gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaPrimary"
                                interactive={interactive}
                            />
                            <ArrowRight className="h-4 w-4" />
                        </div>
                        <div className="inline-flex items-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 dark:border-zinc-700 dark:text-zinc-200">
                            <EditableText
                                instance={instance}
                                fieldKey="ctaSecondary"
                                interactive={interactive}
                            />
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-6">
                    <EditableImage
                        instance={instance}
                        fieldKey="ctaImage"
                        interactive={interactive}
                        className="aspect-[4/3]"
                        roundedClass="rounded-2xl"
                    />
                </div>
            </div>
        </section>
    );
};
