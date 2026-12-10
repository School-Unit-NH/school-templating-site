import type {
    BuilderProjectState,
    SectionCategory,
    SectionDefinition,
    SectionInstance,
    TemplateDefinition,
    TemplateId,
} from '../types';

export const CATEGORY_LABELS: Record<SectionCategory, string> = {
    hero: 'Hero',
    features: 'Features',
    showcase: 'Showcase',
    cta: 'Call to Action',
};

export const SECTION_DEFINITIONS: SectionDefinition[] = [
    // =========================================================================
    // TEMPLATE 1: CLASSIC SAAS
    // =========================================================================
    {
        id: 'hero-classic',
        templateId: 'classic-saas',
        templateName: 'Classic SaaS',
        category: 'hero',
        name: 'Centered SaaS Hero',
        description: 'Centered badge, headline, dual CTA buttons, and a wide 16:9 hero media frame.',
        textFields: [
            { key: 'badge', label: 'Eyebrow Badge', defaultValue: 'BASE TEMPLATE · V1.0' },
            { key: 'headline', label: 'Hero Headline', defaultValue: 'Build your next landing page from clean modular blocks.' },
            {
                key: 'subheadline',
                label: 'Subheadline',
                defaultValue:
                    'Start from a balanced wireframe structure, swap in sections from other layouts, and replace placeholders with your own copy and visuals.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Primary Button', defaultValue: 'Start Building' },
            { key: 'ctaSecondary', label: 'Secondary Button', defaultValue: 'View Architecture' },
        ],
        imageFields: [{ key: 'heroImage', label: 'Hero Showcase Frame', aspectHint: '16:9 Wide' }],
    },
    {
        id: 'features-classic',
        templateId: 'classic-saas',
        templateName: 'Classic SaaS',
        category: 'features',
        name: '3-Column Wireframe Cards',
        description: 'Section heading above three balanced wireframe cards with tags and descriptions.',
        textFields: [
            { key: 'eyebrow', label: 'Section Label', defaultValue: 'CORE CAPABILITIES' },
            { key: 'headline', label: 'Section Headline', defaultValue: 'Structured blocks designed for fast iteration' },
            { key: 'card1Tag', label: 'Card 1 Tag', defaultValue: '01 / LAYOUT' },
            { key: 'card1Title', label: 'Card 1 Title', defaultValue: 'Modular Grid System' },
            {
                key: 'card1Body',
                label: 'Card 1 Description',
                defaultValue: 'Every section aligns on a predictable spacing scale so swapped blocks always fit cleanly.',
                multiline: true,
            },
            { key: 'card2Tag', label: 'Card 2 Tag', defaultValue: '02 / MEDIA' },
            { key: 'card2Title', label: 'Card 2 Title', defaultValue: 'Flexible Image Slots' },
            {
                key: 'card2Body',
                label: 'Card 2 Description',
                defaultValue: 'Drop in uploads from your device or pick reusable assets straight from your saved gallery.',
                multiline: true,
            },
            { key: 'card3Tag', label: 'Card 3 Tag', defaultValue: '03 / COPY' },
            { key: 'card3Title', label: 'Card 3 Title', defaultValue: 'Click-to-Edit Content' },
            {
                key: 'card3Body',
                label: 'Card 3 Description',
                defaultValue: 'Click any heading, paragraph, or button label to refine your messaging in place.',
                multiline: true,
            },
        ],
        imageFields: [],
    },
    {
        id: 'showcase-classic',
        templateId: 'classic-saas',
        templateName: 'Classic SaaS',
        category: 'showcase',
        name: 'Split Media & Checklist',
        description: 'Left 4:3 visual frame paired with right headline, body copy, and 3 key points.',
        textFields: [
            { key: 'eyebrow', label: 'Section Label', defaultValue: 'FEATURE SPOTLIGHT' },
            { key: 'headline', label: 'Spotlight Headline', defaultValue: 'Mix and match sections without breaking visual rhythm' },
            {
                key: 'body',
                label: 'Body Paragraph',
                defaultValue:
                    'Each layout shares a disciplined neutral wireframe grammar so you can combine a hero from one template with a showcase from another effortlessly.',
                multiline: true,
            },
            { key: 'point1', label: 'Bullet Point 1', defaultValue: 'Drag-and-drop section ordering with instant preview' },
            { key: 'point2', label: 'Bullet Point 2', defaultValue: '20 interchangeable section blueprints across 5 styles' },
            { key: 'point3', label: 'Bullet Point 3', defaultValue: 'Clean full-screen preview & JSON project export' },
        ],
        imageFields: [{ key: 'showcaseImage', label: 'Feature Visual', aspectHint: '4:3 Landscape' }],
    },
    {
        id: 'cta-classic',
        templateId: 'classic-saas',
        templateName: 'Classic SaaS',
        category: 'cta',
        name: 'Stats Strip & Centered CTA',
        description: 'Three KPI wireframe metric blocks above a framed centered call-to-action card.',
        textFields: [
            { key: 'stat1Value', label: 'Stat 1 Value', defaultValue: '05' },
            { key: 'stat1Label', label: 'Stat 1 Label', defaultValue: 'Base Templates' },
            { key: 'stat2Value', label: 'Stat 2 Value', defaultValue: '20' },
            { key: 'stat2Label', label: 'Stat 2 Label', defaultValue: 'Swappable Sections' },
            { key: 'stat3Value', label: 'Stat 3 Value', defaultValue: '100%' },
            { key: 'stat3Label', label: 'Stat 3 Label', defaultValue: 'Editable Content' },
            { key: 'headline', label: 'CTA Headline', defaultValue: 'Ready to publish your custom wireframe?' },
            {
                key: 'subheadline',
                label: 'CTA Description',
                defaultValue: 'Preview your finished landing page cleanly or export your project JSON to pick up anytime.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'CTA Button', defaultValue: 'Launch Project' },
        ],
        imageFields: [],
    },

    // =========================================================================
    // TEMPLATE 2: EDITORIAL SPLIT
    // =========================================================================
    {
        id: 'hero-editorial',
        templateId: 'editorial-split',
        templateName: 'Editorial Split',
        category: 'hero',
        name: 'Asymmetric Editorial Hero',
        description: '50/50 magazine split with serif display typography and a tall portrait visual + caption.',
        textFields: [
            { key: 'eyebrow', label: 'Issue / Kicker', defaultValue: 'EDITION 02 · EDITORIAL WIREFRAME' },
            { key: 'headline', label: 'Display Headline', defaultValue: 'Clarity of form, built for thoughtful storytelling.' },
            {
                key: 'subheadline',
                label: 'Lead Paragraph',
                defaultValue:
                    'An asymmetric editorial landing layout featuring generous margins, hairline rules, and intentional hierarchy for studios, schools, and modern publications.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Primary Action', defaultValue: 'Explore Index' },
            { key: 'ctaSecondary', label: 'Secondary Action', defaultValue: 'Read Manifesto' },
            { key: 'captionTitle', label: 'Image Caption Title', defaultValue: 'Plate 01 — Lead Visual' },
            { key: 'captionMeta', label: 'Image Caption Note', defaultValue: '4:5 Portrait Frame' },
        ],
        imageFields: [{ key: 'heroImage', label: 'Editorial Portrait Visual', aspectHint: '4:5 Portrait' }],
    },
    {
        id: 'features-editorial',
        templateId: 'editorial-split',
        templateName: 'Editorial Split',
        category: 'features',
        name: 'Numbered Editorial Index',
        description: 'Two-column editorial header followed by four hairline-divided numbered rows (01–04).',
        textFields: [
            { key: 'eyebrow', label: 'Index Label', defaultValue: 'DIRECTORY' },
            { key: 'headline', label: 'Section Headline', defaultValue: 'Four foundational principles of modular composition.' },
            { key: 'row1Title', label: 'Item 01 Title', defaultValue: 'Typographic Scale' },
            { key: 'row1Body', label: 'Item 01 Description', defaultValue: 'Paired serif headlines and neutral body copy establish immediate visual authority.', multiline: true },
            { key: 'row2Title', label: 'Item 02 Title', defaultValue: 'Disciplined Negative Space' },
            { key: 'row2Body', label: 'Item 02 Description', defaultValue: 'Structured margins and crisp dividing lines guide the reader down every section.', multiline: true },
            { key: 'row3Title', label: 'Item 03 Title', defaultValue: 'Visual Rhythm' },
            { key: 'row3Body', label: 'Item 03 Description', defaultValue: 'Alternating media aspect ratios create momentum without clutter.', multiline: true },
            { key: 'row4Title', label: 'Item 04 Title', defaultValue: 'Seamless Interchange' },
            { key: 'row4Body', label: 'Item 04 Description', defaultValue: 'Every row and frame pairs naturally with sections imported from other templates.', multiline: true },
        ],
        imageFields: [],
    },
    {
        id: 'showcase-editorial',
        templateId: 'editorial-split',
        templateName: 'Editorial Split',
        category: 'showcase',
        name: 'Dual Visual Story & Quote',
        description: 'Wide lead image, pull-quote statement card, and a secondary detail frame.',
        textFields: [
            { key: 'eyebrow', label: 'Section Label', defaultValue: 'CASE STUDY' },
            { key: 'headline', label: 'Story Headline', defaultValue: 'Designed in wireframe first, refined with real media.' },
            {
                key: 'quote',
                label: 'Pull Quote',
                defaultValue: '“Good structure lets content breathe before a single brand color is chosen.”',
                multiline: true,
            },
            { key: 'quoteAuthor', label: 'Quote Attribution', defaultValue: '— Design Systems Handbook' },
            {
                key: 'sideNote',
                label: 'Detail Caption',
                defaultValue: 'Pair a hero photograph on the left with a closer detail frame on the right to tell a two-beat visual story.',
                multiline: true,
            },
        ],
        imageFields: [
            { key: 'primaryImage', label: 'Primary Story Image', aspectHint: '16:10 Landscape' },
            { key: 'secondaryImage', label: 'Secondary Detail Image', aspectHint: '4:3 Detail' },
        ],
    },
    {
        id: 'cta-editorial',
        templateId: 'editorial-split',
        templateName: 'Editorial Split',
        category: 'cta',
        name: 'Editorial Invitation Band',
        description: 'Split horizontal closing band with oversized serif statement and sharp CTA action.',
        textFields: [
            { key: 'eyebrow', label: 'Closing Label', defaultValue: 'NEXT CHAPTER' },
            { key: 'headline', label: 'Closing Statement', defaultValue: 'Compose your story, one section at a time.' },
            {
                key: 'subheadline',
                label: 'Closing Note',
                defaultValue: 'Switch into Edit Content mode to personalize every headline, caption, and photograph.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Action Button', defaultValue: 'Request Access' },
            { key: 'footnote', label: 'Footnote', defaultValue: 'No setup required · Saves locally in your browser' },
        ],
        imageFields: [],
    },

    // =========================================================================
    // TEMPLATE 3: BENTO MODULAR
    // =========================================================================
    {
        id: 'hero-bento',
        templateId: 'bento-modular',
        templateName: 'Bento Modular',
        category: 'hero',
        name: '3-Tile Bento Hero',
        description: 'Compact technical header above a 3-tile bento grid combining media and live metrics.',
        textFields: [
            { key: 'badge', label: 'Status Tag', defaultValue: 'SYSTEM // BENTO-03' },
            { key: 'headline', label: 'Hero Headline', defaultValue: 'Modular interface architecture for modern teams.' },
            {
                key: 'subheadline',
                label: 'Hero Summary',
                defaultValue: 'Pack key information, metrics, and hero visuals into structured bento tiles that stay scannable at any viewport size.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Primary Button', defaultValue: 'Deploy Layout' },
            { key: 'tile1Metric', label: 'Tile 1 Metric', defaultValue: '99.9%' },
            { key: 'tile1Label', label: 'Tile 1 Label', defaultValue: 'Grid consistency across every breakpoint' },
            { key: 'tile2Metric', label: 'Tile 2 Metric', defaultValue: '4×5' },
            { key: 'tile2Label', label: 'Tile 2 Label', defaultValue: 'Sections per blueprint across five themes' },
        ],
        imageFields: [{ key: 'heroImage', label: 'Main Bento Visual', aspectHint: '16:10 Tile' }],
    },
    {
        id: 'features-bento',
        templateId: 'bento-modular',
        templateName: 'Bento Modular',
        category: 'features',
        name: 'Asymmetric 4-Card Bento',
        description: 'Wide featured bento card with image slot alongside three compact technical spec cards.',
        textFields: [
            { key: 'eyebrow', label: 'Module Header', defaultValue: 'MODULE MATRIX' },
            { key: 'headline', label: 'Section Headline', defaultValue: 'Every building block, neatly containerized.' },
            { key: 'featuredTitle', label: 'Featured Tile Title', defaultValue: 'Live Component Canvas' },
            {
                key: 'featuredBody',
                label: 'Featured Tile Description',
                defaultValue: 'Swap entire sections in or out while keeping typography, padding, and borders harmonized.',
                multiline: true,
            },
            { key: 'spec1Tag', label: 'Spec 1 Code', defaultValue: 'MOD-01' },
            { key: 'spec1Title', label: 'Spec 1 Title', defaultValue: 'Zero-Friction Reorder' },
            { key: 'spec1Body', label: 'Spec 1 Description', defaultValue: 'Drag handles and quick arrows let you test hierarchy in seconds.', multiline: true },
            { key: 'spec2Tag', label: 'Spec 2 Code', defaultValue: 'MOD-02' },
            { key: 'spec2Title', label: 'Spec 2 Title', defaultValue: 'Persistent Gallery' },
            { key: 'spec2Body', label: 'Spec 2 Description', defaultValue: 'Upload images once and reuse them anywhere in your layout.', multiline: true },
            { key: 'spec3Tag', label: 'Spec 3 Code', defaultValue: 'MOD-03' },
            { key: 'spec3Title', label: 'Spec 3 Title', defaultValue: 'JSON Portability' },
            { key: 'spec3Body', label: 'Spec 3 Description', defaultValue: 'Export your complete section layout and copy as a clean JSON file.', multiline: true },
        ],
        imageFields: [{ key: 'featuredImage', label: 'Featured Tile Visual', aspectHint: '16:9 Tile' }],
    },
    {
        id: 'showcase-bento',
        templateId: 'bento-modular',
        templateName: 'Bento Modular',
        category: 'showcase',
        name: '3-Step Workflow Strip',
        description: 'Connected 01 -> 02 -> 03 step cards paired with a full-width wireframe diagram slot.',
        textFields: [
            { key: 'eyebrow', label: 'Workflow Label', defaultValue: 'PIPELINE' },
            { key: 'headline', label: 'Workflow Headline', defaultValue: 'Three steps from blank wireframe to finished page.' },
            { key: 'step1Title', label: 'Step 01 Title', defaultValue: 'Select Blueprint' },
            { key: 'step1Body', label: 'Step 01 Body', defaultValue: 'Pick one of five starting layouts tailored to your story.', multiline: true },
            { key: 'step2Title', label: 'Step 02 Title', defaultValue: 'Rearrange & Swap' },
            { key: 'step2Body', label: 'Step 02 Body', defaultValue: 'Pull sections from any other blueprint and reorder freely.', multiline: true },
            { key: 'step3Title', label: 'Step 03 Title', defaultValue: 'Populate Content' },
            { key: 'step3Body', label: 'Step 03 Body', defaultValue: 'Click text to rewrite and drop in photos from your gallery.', multiline: true },
        ],
        imageFields: [{ key: 'diagramImage', label: 'Workflow Preview Frame', aspectHint: '21:9 Strip' }],
    },
    {
        id: 'cta-bento',
        templateId: 'bento-modular',
        templateName: 'Bento Modular',
        category: 'cta',
        name: 'Spec Checklist & Action Panel',
        description: 'Two-tile closing bento: left specification checklist and right framed action panel.',
        textFields: [
            { key: 'eyebrow', label: 'Panel Label', defaultValue: 'READY TO SHIP' },
            { key: 'listTitle', label: 'Checklist Heading', defaultValue: 'Included in every template build' },
            { key: 'item1', label: 'Checklist Item 1', defaultValue: 'Responsive mobile-to-desktop grid framing' },
            { key: 'item2', label: 'Checklist Item 2', defaultValue: 'Light & dark monochrome wireframe modes' },
            { key: 'item3', label: 'Checklist Item 3', defaultValue: 'Automatic browser draft persistence' },
            { key: 'ctaTitle', label: 'Action Card Title', defaultValue: 'Start customizing this blueprint' },
            { key: 'ctaBody', label: 'Action Card Copy', defaultValue: 'Open preview mode anytime to review your work without editor controls.', multiline: true },
            { key: 'ctaPrimary', label: 'CTA Button', defaultValue: 'Get Started Now' },
        ],
        imageFields: [],
    },

    // =========================================================================
    // TEMPLATE 4: PRODUCT SHOWCASE
    // =========================================================================
    {
        id: 'hero-showcase',
        templateId: 'product-showcase',
        templateName: 'Product Showcase',
        category: 'hero',
        name: 'Visual-First Showcase Hero',
        description: 'Wireframe top bar, split headline/CTA header, and a panoramic hero showcase canvas.',
        textFields: [
            { key: 'brandTag', label: 'Wireframe Brand Label', defaultValue: 'STUDIO // PRODUCT-04' },
            { key: 'metaTag', label: 'Right Status Label', defaultValue: 'RELEASE 2026' },
            { key: 'headline', label: 'Hero Headline', defaultValue: 'Put your product front and center.' },
            {
                key: 'subheadline',
                label: 'Hero Description',
                defaultValue: 'A visual-first landing layout with generous media slots built to showcase physical products, apps, or campus spaces.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Primary Button', defaultValue: 'Explore Showcase' },
        ],
        imageFields: [{ key: 'heroImage', label: 'Panoramic Hero Canvas', aspectHint: '16:9 Panoramic' }],
    },
    {
        id: 'features-showcase',
        templateId: 'product-showcase',
        templateName: 'Product Showcase',
        category: 'features',
        name: '2×2 Visual Feature Cards',
        description: 'Four media-backed cards where each highlight pairs a 16:10 image slot with copy.',
        textFields: [
            { key: 'eyebrow', label: 'Section Label', defaultValue: 'VISUAL HIGHLIGHTS' },
            { key: 'headline', label: 'Section Headline', defaultValue: 'Show, do not just tell.' },
            { key: 'card1Title', label: 'Card 1 Title', defaultValue: 'Precision Interface' },
            { key: 'card1Body', label: 'Card 1 Description', defaultValue: 'Highlight key screens or hardware details with dedicated framed slots.', multiline: true },
            { key: 'card2Title', label: 'Card 2 Title', defaultValue: 'Crafted Details' },
            { key: 'card2Body', label: 'Card 2 Description', defaultValue: 'Upload close-up photography or diagrams directly from your gallery.', multiline: true },
            { key: 'card3Title', label: 'Card 3 Title', defaultValue: 'Built to Scale' },
            { key: 'card3Body', label: 'Card 3 Description', defaultValue: 'Keep messaging concise beside balanced 16:10 wireframe frames.', multiline: true },
            { key: 'card4Title', label: 'Card 4 Title', defaultValue: 'Ready for Launch' },
            { key: 'card4Body', label: 'Card 4 Description', defaultValue: 'Rearrange or swap individual sections whenever your story evolves.', multiline: true },
        ],
        imageFields: [
            { key: 'card1Image', label: 'Card 1 Image', aspectHint: '16:10 Card' },
            { key: 'card2Image', label: 'Card 2 Image', aspectHint: '16:10 Card' },
            { key: 'card3Image', label: 'Card 3 Image', aspectHint: '16:10 Card' },
            { key: 'card4Image', label: 'Card 4 Image', aspectHint: '16:10 Card' },
        ],
    },
    {
        id: 'showcase-showcase',
        templateId: 'product-showcase',
        templateName: 'Product Showcase',
        category: 'showcase',
        name: '3-Column Gallery Strip',
        description: 'Three portrait/square visual cards with category tags and captions.',
        textFields: [
            { key: 'eyebrow', label: 'Gallery Label', defaultValue: 'LOOKBOOK' },
            { key: 'headline', label: 'Gallery Headline', defaultValue: 'Three perspectives in one cohesive strip' },
            { key: 'item1Tag', label: 'Frame 1 Tag', defaultValue: 'VIEW 01' },
            { key: 'item1Caption', label: 'Frame 1 Caption', defaultValue: 'Primary hero angle or campus overview' },
            { key: 'item2Tag', label: 'Frame 2 Tag', defaultValue: 'VIEW 02' },
            { key: 'item2Caption', label: 'Frame 2 Caption', defaultValue: 'Interactive workflow or close-up detail' },
            { key: 'item3Tag', label: 'Frame 3 Tag', defaultValue: 'VIEW 03' },
            { key: 'item3Caption', label: 'Frame 3 Caption', defaultValue: 'Community, team, or outcome highlight' },
        ],
        imageFields: [
            { key: 'gallery1', label: 'Gallery Frame 1', aspectHint: '4:5 Frame' },
            { key: 'gallery2', label: 'Gallery Frame 2', aspectHint: '4:5 Frame' },
            { key: 'gallery3', label: 'Gallery Frame 3', aspectHint: '4:5 Frame' },
        ],
    },
    {
        id: 'cta-showcase',
        templateId: 'product-showcase',
        templateName: 'Product Showcase',
        category: 'cta',
        name: 'Split Preview CTA',
        description: 'Left headline and dual action buttons paired with a right 4:3 product preview frame.',
        textFields: [
            { key: 'eyebrow', label: 'Closing Label', defaultValue: 'FINAL CALL' },
            { key: 'headline', label: 'CTA Headline', defaultValue: 'Bring your visual showcase to life.' },
            {
                key: 'subheadline',
                label: 'CTA Body',
                defaultValue: 'Drop your best product imagery into this closing frame and pair it with a clear next step for visitors.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Primary Button', defaultValue: 'Book a Demo' },
            { key: 'ctaSecondary', label: 'Secondary Button', defaultValue: 'Download Spec Sheet' },
        ],
        imageFields: [{ key: 'ctaImage', label: 'Closing Preview Frame', aspectHint: '4:3 Preview' }],
    },

    // =========================================================================
    // TEMPLATE 5: BOLD MINIMAL
    // =========================================================================
    {
        id: 'hero-minimal',
        templateId: 'bold-minimal',
        templateName: 'Bold Minimal',
        category: 'hero',
        name: 'Swiss Typographic Hero',
        description: 'Oversized sharp-bordered display headline with a 3-column metadata, media, and CTA footer bar.',
        textFields: [
            { key: 'indexCode', label: 'Top Index Label', defaultValue: 'INDEX 05 / SWISS WIREFRAME' },
            { key: 'headlineLine1', label: 'Display Line 1', defaultValue: 'LESS NOISE.' },
            { key: 'headlineLine2', label: 'Display Line 2', defaultValue: 'SHARPER STRUCTURE.' },
            {
                key: 'tagline',
                label: 'Bottom Left Statement',
                defaultValue: 'Zero-radius geometry, heavy architectural borders, and bold typography built for maximum clarity.',
                multiline: true,
            },
            { key: 'ctaPrimary', label: 'Primary CTA', defaultValue: 'ENTER STUDIO ->' },
        ],
        imageFields: [{ key: 'heroThumb', label: 'Inset Media Frame', aspectHint: '16:10 Inset' }],
    },
    {
        id: 'features-minimal',
        templateId: 'bold-minimal',
        templateName: 'Bold Minimal',
        category: 'features',
        name: '4-Column Bordered Matrix',
        description: 'High-contrast 2px bordered four-column metric and capability grid.',
        textFields: [
            { key: 'eyebrow', label: 'Matrix Header', defaultValue: 'SPECIFICATIONS / 01–04' },
            { key: 'col1Num', label: 'Column 1 Metric', defaultValue: '01' },
            { key: 'col1Title', label: 'Column 1 Title', defaultValue: 'Sharp Grid' },
            { key: 'col1Body', label: 'Column 1 Body', defaultValue: 'Strict rectangular cells eliminate visual drift.', multiline: true },
            { key: 'col2Num', label: 'Column 2 Metric', defaultValue: '02' },
            { key: 'col2Title', label: 'Column 2 Title', defaultValue: 'High Contrast' },
            { key: 'col2Body', label: 'Column 2 Body', defaultValue: 'Monochrome wireframe framing keeps focus on hierarchy.', multiline: true },
            { key: 'col3Num', label: 'Column 3 Metric', defaultValue: '03' },
            { key: 'col3Title', label: 'Column 3 Title', defaultValue: 'Instant Swap' },
            { key: 'col3Body', label: 'Column 3 Body', defaultValue: 'Mix brutalist blocks with softer templates freely.', multiline: true },
            { key: 'col4Num', label: 'Column 4 Metric', defaultValue: '04' },
            { key: 'col4Title', label: 'Column 4 Title', defaultValue: 'Direct Edit' },
            { key: 'col4Body', label: 'Column 4 Body', defaultValue: 'Every label and visual slot updates in one click.', multiline: true },
        ],
        imageFields: [],
    },
    {
        id: 'showcase-minimal',
        templateId: 'bold-minimal',
        templateName: 'Bold Minimal',
        category: 'showcase',
        name: 'Statement & Split Media Block',
        description: 'Full-width bold mission statement above a 12-column image and annotated notes block.',
        textFields: [
            { key: 'eyebrow', label: 'Block Label', defaultValue: 'MANIFESTO // 03' },
            {
                key: 'statement',
                label: 'Mission Statement',
                defaultValue: 'A strong layout works in pure black and white before decoration ever enters the room.',
                multiline: true,
            },
            { key: 'noteTitle', label: 'Side Note Heading', defaultValue: 'ARCHITECTURAL NOTE' },
            {
                key: 'noteBody',
                label: 'Side Note Copy',
                defaultValue: 'Use this generous media frame for bold photography, campus architecture, or product diagrams alongside concise editorial notes.',
                multiline: true,
            },
            { key: 'noteFooter', label: 'Metadata Tag', defaultValue: 'GRID: 12-COL · RATIO: 16:10' },
        ],
        imageFields: [{ key: 'showcaseImage', label: 'Monolith Visual Frame', aspectHint: '16:10 Wide' }],
    },
    {
        id: 'cta-minimal',
        templateId: 'bold-minimal',
        templateName: 'Bold Minimal',
        category: 'cta',
        name: 'Inverted Monolith CTA',
        description: 'High-contrast inverted monochrome banner with bold headline and sharp button.',
        textFields: [
            { key: 'eyebrow', label: 'Top Tag', defaultValue: 'END OF PAGE // ACTION' },
            { key: 'headline', label: 'CTA Headline', defaultValue: 'START WITH STRUCTURE. SHIP FASTER.' },
            { key: 'ctaPrimary', label: 'Action Button', defaultValue: 'CREATE PAGE NOW' },
        ],
        imageFields: [],
    },
];

export const SECTION_DEFINITION_MAP: Record<string, SectionDefinition> = Object.fromEntries(
    SECTION_DEFINITIONS.map((def) => [def.id, def])
);

export const TEMPLATES: TemplateDefinition[] = [
    {
        id: 'classic-saas',
        name: 'Classic SaaS',
        tagline: 'Balanced centered layout with crisp rounded wireframe cards',
        styleNote: 'Centered · Rounded Wireframe',
        sectionIds: ['hero-classic', 'features-classic', 'showcase-classic', 'cta-classic'],
    },
    {
        id: 'editorial-split',
        name: 'Editorial Split',
        tagline: 'Magazine-inspired asymmetric splits with serif display hierarchy',
        styleNote: 'Asymmetric · Serif Editorial',
        sectionIds: ['hero-editorial', 'features-editorial', 'showcase-editorial', 'cta-editorial'],
    },
    {
        id: 'bento-modular',
        name: 'Bento Modular',
        tagline: 'Structured bento grid cells with technical monospace accents',
        styleNote: 'Modular · Bento Grid',
        sectionIds: ['hero-bento', 'features-bento', 'showcase-bento', 'cta-bento'],
    },
    {
        id: 'product-showcase',
        name: 'Product Showcase',
        tagline: 'Visual-first layout packed with generous image gallery slots',
        styleNote: 'Media-Heavy · Gallery',
        sectionIds: ['hero-showcase', 'features-showcase', 'showcase-showcase', 'cta-showcase'],
    },
    {
        id: 'bold-minimal',
        name: 'Bold Minimal',
        tagline: 'High-contrast Swiss brutalist wireframe with sharp 2px borders',
        styleNote: 'Brutalist · High-Contrast',
        sectionIds: ['hero-minimal', 'features-minimal', 'showcase-minimal', 'cta-minimal'],
    },
];

export const TEMPLATE_MAP: Record<TemplateId, TemplateDefinition> = Object.fromEntries(
    TEMPLATES.map((tpl) => [tpl.id, tpl])
) as Record<TemplateId, TemplateDefinition>;

export function createSectionInstance(definitionId: string): SectionInstance {
    const def = SECTION_DEFINITION_MAP[definitionId];
    if (!def) {
        throw new Error(`Unknown section definition: ${definitionId}`);
    }

    const textValues: Record<string, string> = {};
    for (const field of def.textFields) {
        textValues[field.key] = field.defaultValue;
    }

    const imageValues: Record<string, string | null> = {};
    for (const field of def.imageFields) {
        imageValues[field.key] = null;
    }

    return {
        instanceId: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        definitionId,
        textValues,
        imageValues,
    };
}

export function createDefaultProjectState(templateId: TemplateId = 'classic-saas'): BuilderProjectState {
    const template = TEMPLATE_MAP[templateId];
    return {
        version: 1,
        activeTemplateId: template.id,
        sections: template.sectionIds.map((id) => createSectionInstance(id)),
        currentStep: 'template',
    };
}
