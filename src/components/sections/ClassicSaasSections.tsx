import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { SectionInstance } from '../../types';
import { EditableText } from '../wireframe/EditableText';
import { EditableImage } from '../wireframe/EditableImage';

export interface SectionComponentProps {
    instance: SectionInstance;
    interactive: boolean;
}

export const HeroClassicSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    return (
        <section className="wireframe-grid-bg border-b border-zinc-200 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 lg:py-28">
            <div className="mx-auto max-w-5xl text-center">
                <div className="mb-6 inline-flex items-center rounded-full border border-zinc-300 bg-white px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                    <EditableText instance={instance} fieldKey="badge" interactive={interactive} />
                </div>

                <EditableText
                    instance={instance}
                    fieldKey="headline"
                    as="h1"
                    interactive={interactive}
                    className="mx-auto mb-6 max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl"
                />

                <EditableText
                    instance={instance}
                    fieldKey="subheadline"
                    as="p"
                    interactive={interactive}
                    className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
                />

                <div className="mb-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <div className="inline-flex items-center gap-2 rounded-lg border-2 border-zinc-900 bg-zinc-900 px-6 py-3 text-sm font-semibold text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950">
                        <EditableText
                            instance={instance}
                            fieldKey="ctaPrimary"
                            interactive={interactive}
                        />
                        <ArrowRight className="h-4 w-4" />
                    </div>
                    <div className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                        <EditableText
                            instance={instance}
                            fieldKey="ctaSecondary"
                            interactive={interactive}
                        />
                    </div>
                </div>

                <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-4">
                    <div className="mb-3 flex items-center gap-1.5 px-1">
                        <span className="h-2.5 w-2.5 rounded-full border border-zinc-400 dark:border-zinc-600" />
                        <span className="h-2.5 w-2.5 rounded-full border border-zinc-400 dark:border-zinc-600" />
                        <span className="h-2.5 w-2.5 rounded-full border border-zinc-400 dark:border-zinc-600" />
                        <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                            preview.wireframe / 16:9
                        </span>
                    </div>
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

export const FeaturesClassicSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const cards = [
        { tag: 'card1Tag', title: 'card1Title', body: 'card1Body' },
        { tag: 'card2Tag', title: 'card2Title', body: 'card2Body' },
        { tag: 'card3Tag', title: 'card3Title', body: 'card3Body' },
    ];

    return (
        <section className="border-b border-zinc-200 bg-zinc-50/70 px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-100">
            <div className="mx-auto max-w-6xl">
                <div className="mb-14 max-w-2xl">
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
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
                    {cards.map((card) => (
                        <div
                            key={card.tag}
                            className="flex flex-col justify-between rounded-2xl border border-zinc-300 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            <div>
                                <div className="mb-6 inline-flex rounded border border-zinc-300 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                                    <EditableText
                                        instance={instance}
                                        fieldKey={card.tag}
                                        interactive={interactive}
                                    />
                                </div>
                                <EditableText
                                    instance={instance}
                                    fieldKey={card.title}
                                    as="h3"
                                    interactive={interactive}
                                    className="mb-3 block text-xl font-bold text-zinc-950 dark:text-white"
                                />
                                <EditableText
                                    instance={instance}
                                    fieldKey={card.body}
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

export const ShowcaseClassicSection: React.FC<SectionComponentProps> = ({
    instance,
    interactive,
}) => {
    const points = ['point1', 'point2', 'point3'];

    return (
        <section className="border-b border-zinc-200 bg-white px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
                <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
                    <EditableImage
                        instance={instance}
                        fieldKey="showcaseImage"
                        interactive={interactive}
                        className="aspect-[4/3]"
                        roundedClass="rounded-xl"
                    />
                </div>

                <div>
                    <EditableText
                        instance={instance}
                        fieldKey="eyebrow"
                        as="p"
                        interactive={interactive}
                        className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="headline"
                        as="h2"
                        interactive={interactive}
                        className="mb-5 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl"
                    />
                    <EditableText
                        instance={instance}
                        fieldKey="body"
                        as="p"
                        interactive={interactive}
                        className="mb-8 text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
                    />

                    <ul className="space-y-3.5 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                        {points.map((key) => (
                            <li key={key} className="flex items-start gap-3">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-900 text-zinc-900 dark:border-zinc-200 dark:text-zinc-200">
                                    <Check className="h-3 w-3" />
                                </span>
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
            </div>
        </section>
    );
};

export const CtaClassicSection: React.FC<SectionComponentProps> = ({ instance, interactive }) => {
    const stats = [
        { value: 'stat1Value', label: 'stat1Label' },
        { value: 'stat2Value', label: 'stat2Label' },
        { value: 'stat3Value', label: 'stat3Label' },
    ];

    return (
        <section className="wireframe-dot-bg border-b border-zinc-200 bg-zinc-50 px-6 py-20 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <div className="mx-auto max-w-5xl space-y-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <div
                            key={stat.value}
                            className="rounded-xl border border-zinc-300 bg-white p-6 text-center dark:border-zinc-800 dark:bg-zinc-900"
                        >
                            <EditableText
                                instance={instance}
                                fieldKey={stat.value}
                                as="div"
                                interactive={interactive}
                                className="mb-1 font-mono text-3xl font-bold text-zinc-950 dark:text-white"
                            />
                            <EditableText
                                instance={instance}
                                fieldKey={stat.label}
                                as="div"
                                interactive={interactive}
                                className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
                            />
                        </div>
                    ))}
                </div>

                <div className="rounded-2xl border-2 border-zinc-900 bg-white px-8 py-12 text-center dark:border-zinc-200 dark:bg-zinc-900 sm:px-14">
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
                        className="mx-auto mb-8 max-w-xl text-base text-zinc-600 dark:text-zinc-400"
                    />
                    <div className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-7 py-3.5 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                        <EditableText
                            instance={instance}
                            fieldKey="ctaPrimary"
                            interactive={interactive}
                        />
                        <ArrowRight className="h-4 w-4" />
                    </div>
                </div>
            </div>
        </section>
    );
};
