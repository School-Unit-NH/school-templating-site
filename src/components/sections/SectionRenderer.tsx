import React from 'react';
import type { SectionInstance } from '../../types';
import {
    CtaClassicSection,
    FeaturesClassicSection,
    HeroClassicSection,
    ShowcaseClassicSection,
    type SectionComponentProps,
} from './ClassicSaasSections';
import {
    CtaEditorialSection,
    FeaturesEditorialSection,
    HeroEditorialSection,
    ShowcaseEditorialSection,
} from './EditorialSplitSections';
import {
    CtaBentoSection,
    FeaturesBentoSection,
    HeroBentoSection,
    ShowcaseBentoSection,
} from './BentoModularSections';
import {
    CtaShowcaseSection,
    FeaturesShowcaseSection,
    HeroShowcaseSection,
    ShowcaseGallerySection,
} from './ProductShowcaseSections';
import {
    CtaMinimalSection,
    FeaturesMinimalSection,
    HeroMinimalSection,
    ShowcaseMinimalSection,
} from './BoldMinimalSections';

const SECTION_COMPONENT_MAP: Record<string, React.FC<SectionComponentProps>> = {
    'hero-classic': HeroClassicSection,
    'features-classic': FeaturesClassicSection,
    'showcase-classic': ShowcaseClassicSection,
    'cta-classic': CtaClassicSection,

    'hero-editorial': HeroEditorialSection,
    'features-editorial': FeaturesEditorialSection,
    'showcase-editorial': ShowcaseEditorialSection,
    'cta-editorial': CtaEditorialSection,

    'hero-bento': HeroBentoSection,
    'features-bento': FeaturesBentoSection,
    'showcase-bento': ShowcaseBentoSection,
    'cta-bento': CtaBentoSection,

    'hero-showcase': HeroShowcaseSection,
    'features-showcase': FeaturesShowcaseSection,
    'showcase-showcase': ShowcaseGallerySection,
    'cta-showcase': CtaShowcaseSection,

    'hero-minimal': HeroMinimalSection,
    'features-minimal': FeaturesMinimalSection,
    'showcase-minimal': ShowcaseMinimalSection,
    'cta-minimal': CtaMinimalSection,
};

interface SectionRendererProps {
    instance: SectionInstance;
    interactive: boolean;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({ instance, interactive }) => {
    const Component = SECTION_COMPONENT_MAP[instance.definitionId];
    if (!Component) {
        return (
            <div className="border-b border-dashed border-zinc-400 p-12 text-center font-mono text-sm text-zinc-500">
                Unknown section: {instance.definitionId}
            </div>
        );
    }
    return <Component instance={instance} interactive={interactive} />;
};
