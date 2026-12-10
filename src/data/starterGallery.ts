import luxuryHero from '../assets/luxury_hero.png';
import type { GalleryImage } from '../types';

function svgToDataUrl(svg: string): string {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const STARTER_GALLERY: GalleryImage[] = [
    {
        id: 'starter-dashboard-ui',
        name: 'Dashboard Wireframe UI',
        source: 'starter',
        createdAt: 1,
        dataUrl: svgToDataUrl(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
                <rect width="800" height="500" fill="#f8fafc"/>
                <rect x="24" y="24" width="752" height="452" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                <line x1="24" y1="68" x2="776" y2="68" stroke="#cbd5e1" stroke-width="1.5"/>
                <circle cx="50" cy="46" r="6" fill="#0f172a"/>
                <circle cx="70" cy="46" r="6" fill="#94a3b8"/>
                <circle cx="90" cy="46" r="6" fill="#cbd5e1"/>
                <rect x="24" y="68" width="168" height="408" fill="#f1f5f9"/>
                <line x1="192" y1="68" x2="192" y2="476" stroke="#cbd5e1" stroke-width="1.5"/>
                <rect x="44" y="96" width="128" height="16" rx="4" fill="#0f172a"/>
                <rect x="44" y="128" width="104" height="12" rx="4" fill="#94a3b8"/>
                <rect x="44" y="152" width="116" height="12" rx="4" fill="#cbd5e1"/>
                <rect x="44" y="176" width="96" height="12" rx="4" fill="#cbd5e1"/>
                <rect x="44" y="200" width="112" height="12" rx="4" fill="#cbd5e1"/>
                <rect x="220" y="96" width="164" height="84" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="404" y="96" width="164" height="84" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="588" y="96" width="164" height="84" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="236" y="116" width="64" height="10" rx="3" fill="#94a3b8"/>
                <rect x="236" y="140" width="102" height="22" rx="4" fill="#0f172a"/>
                <rect x="420" y="116" width="64" height="10" rx="3" fill="#94a3b8"/>
                <rect x="420" y="140" width="90" height="22" rx="4" fill="#0f172a"/>
                <rect x="604" y="116" width="64" height="10" rx="3" fill="#94a3b8"/>
                <rect x="604" y="140" width="112" height="22" rx="4" fill="#0f172a"/>
                <rect x="220" y="204" width="532" height="244" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
                <polyline points="250,400 320,350 390,368 470,290 550,315 630,248 720,270" fill="none" stroke="#0f172a" stroke-width="3"/>
                <circle cx="320" cy="350" r="5" fill="#0f172a"/>
                <circle cx="470" cy="290" r="5" fill="#0f172a"/>
                <circle cx="630" cy="248" r="5" fill="#0f172a"/>
                <line x1="248" y1="414" x2="726" y2="414" stroke="#cbd5e1" stroke-width="1.5"/>
            </svg>
        `),
    },
    {
        id: 'starter-architectural-grid',
        name: 'Architectural Blueprint',
        source: 'starter',
        createdAt: 2,
        dataUrl: svgToDataUrl(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
                <rect width="800" height="500" fill="#0f172a"/>
                <g stroke="#1e293b" stroke-width="1">
                    <line x1="80" y1="0" x2="80" y2="500"/><line x1="160" y1="0" x2="160" y2="500"/>
                    <line x1="240" y1="0" x2="240" y2="500"/><line x1="320" y1="0" x2="320" y2="500"/>
                    <line x1="400" y1="0" x2="400" y2="500"/><line x1="480" y1="0" x2="480" y2="500"/>
                    <line x1="560" y1="0" x2="560" y2="500"/><line x1="640" y1="0" x2="640" y2="500"/>
                    <line x1="720" y1="0" x2="720" y2="500"/>
                    <line x1="0" y1="100" x2="800" y2="100"/><line x1="0" y1="200" x2="800" y2="200"/>
                    <line x1="0" y1="300" x2="800" y2="300"/><line x1="0" y1="400" x2="800" y2="400"/>
                </g>
                <polygon points="400,80 620,190 620,390 400,450 180,390 180,190" stroke="#e2e8f0" stroke-width="2" fill="#1e293b" fill-opacity="0.45"/>
                <line x1="400" y1="80" x2="400" y2="450" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 6"/>
                <line x1="180" y1="190" x2="400" y2="275" stroke="#e2e8f0" stroke-width="2"/>
                <line x1="620" y1="190" x2="400" y2="275" stroke="#e2e8f0" stroke-width="2"/>
                <circle cx="400" cy="275" r="76" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>
                <circle cx="400" cy="80" r="5" fill="#f8fafc"/>
                <circle cx="180" cy="190" r="5" fill="#f8fafc"/>
                <circle cx="620" cy="190" r="5" fill="#f8fafc"/>
                <circle cx="400" cy="275" r="6" fill="#f8fafc"/>
                <text x="48" y="458" fill="#94a3b8" font-family="monospace" font-size="14" letter-spacing="3">FIG. 02 — STRUCTURAL ELEVATION</text>
            </svg>
        `),
    },
    {
        id: 'starter-editorial-monolith',
        name: 'Editorial Geometry',
        source: 'starter',
        createdAt: 3,
        dataUrl: svgToDataUrl(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
                <rect width="800" height="600" fill="#f5f5f4"/>
                <rect x="90" y="70" width="320" height="460" fill="#e7e5e4" stroke="#1c1917" stroke-width="2"/>
                <circle cx="470" cy="280" r="170" fill="#1c1917"/>
                <circle cx="470" cy="280" r="110" fill="#f5f5f4"/>
                <rect x="330" y="340" width="360" height="190" fill="#ffffff" stroke="#1c1917" stroke-width="2"/>
                <line x1="365" y1="395" x2="640" y2="395" stroke="#1c1917" stroke-width="3"/>
                <line x1="365" y1="430" x2="590" y2="430" stroke="#78716c" stroke-width="2"/>
                <line x1="365" y1="455" x2="540" y2="455" stroke="#a8a29e" stroke-width="2"/>
                <text x="115" y="112" fill="#1c1917" font-family="serif" font-size="20">ISSUE 04</text>
            </svg>
        `),
    },
    {
        id: 'starter-mobile-showcase',
        name: 'Device Frame Mockup',
        source: 'starter',
        createdAt: 4,
        dataUrl: svgToDataUrl(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
                <rect width="800" height="500" fill="#f4f4f5"/>
                <rect x="110" y="54" width="310" height="392" rx="22" fill="#ffffff" stroke="#18181b" stroke-width="2.5"/>
                <rect x="220" y="74" width="90" height="10" rx="5" fill="#18181b"/>
                <rect x="136" y="108" width="258" height="130" rx="12" fill="#e4e4e7" stroke="#18181b" stroke-width="1.5"/>
                <line x1="136" y1="108" x2="394" y2="238" stroke="#a1a1aa" stroke-width="1"/>
                <line x1="394" y1="108" x2="136" y2="238" stroke="#a1a1aa" stroke-width="1"/>
                <rect x="136" y="258" width="180" height="16" rx="4" fill="#18181b"/>
                <rect x="136" y="286" width="244" height="10" rx="3" fill="#a1a1aa"/>
                <rect x="136" y="306" width="214" height="10" rx="3" fill="#a1a1aa"/>
                <rect x="136" y="346" width="258" height="44" rx="10" fill="#18181b"/>
                <rect x="462" y="108" width="230" height="150" rx="16" fill="#ffffff" stroke="#18181b" stroke-width="2"/>
                <rect x="486" y="136" width="110" height="12" rx="3" fill="#71717a"/>
                <rect x="486" y="164" width="150" height="34" rx="6" fill="#18181b"/>
                <rect x="486" y="212" width="180" height="14" rx="4" fill="#d4d4d8"/>
                <rect x="462" y="282" width="230" height="110" rx="16" fill="#18181b"/>
                <rect x="486" y="310" width="120" height="12" rx="3" fill="#a1a1aa"/>
                <rect x="486" y="338" width="174" height="24" rx="5" fill="#f4f4f5"/>
            </svg>
        `),
    },
    {
        id: 'starter-minimal-landscape',
        name: 'Minimal Horizon',
        source: 'starter',
        createdAt: 5,
        dataUrl: svgToDataUrl(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
                <rect width="800" height="500" fill="#fafafa"/>
                <circle cx="590" cy="145" r="58" fill="#18181b"/>
                <path d="M0 350 L210 205 L390 310 L565 190 L800 330 L800 500 L0 500 Z" fill="#e4e4e7" stroke="#18181b" stroke-width="2"/>
                <path d="M0 405 L165 305 L350 385 L520 295 L700 390 L800 350 L800 500 L0 500 Z" fill="#d4d4d8" stroke="#18181b" stroke-width="2"/>
                <line x1="0" y1="435" x2="800" y2="435" stroke="#18181b" stroke-width="2"/>
            </svg>
        `),
    },
    {
        id: 'starter-luxury-editorial',
        name: 'Studio Editorial Photo',
        source: 'starter',
        createdAt: 6,
        dataUrl: luxuryHero,
    },
];
