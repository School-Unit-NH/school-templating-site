import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { SectionInstance } from '../../types';
import { SectionRenderer } from '../sections/SectionRenderer';

const DESKTOP_CANVAS_WIDTH = 1280;

interface ScaledPagePreviewProps {
    sections: SectionInstance[];
    label?: string;
}

export const ScaledPagePreview: React.FC<ScaledPagePreviewProps> = ({ sections, label }) => {
    const viewportRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [viewportSize, setViewportSize] = useState({ width: 1000, height: 680 });
    const [contentHeight, setContentHeight] = useState(2400);

    useLayoutEffect(() => {
        const vp = viewportRef.current;
        const content = contentRef.current;
        if (!vp || !content) return;

        const updateMeasurements = () => {
            setViewportSize({
                width: vp.clientWidth,
                height: vp.clientHeight,
            });
            const h = content.scrollHeight;
            if (h > 0) setContentHeight(h);
        };

        updateMeasurements();
        const ro = new ResizeObserver(updateMeasurements);
        ro.observe(vp);
        ro.observe(content);
        return () => ro.disconnect();
    }, [sections]);

    useEffect(() => {
        // Re-measure shortly after template switch in case fonts/images settle
        const timer = window.setTimeout(() => {
            if (contentRef.current && contentRef.current.scrollHeight > 0) {
                setContentHeight(contentRef.current.scrollHeight);
            }
        }, 60);
        return () => window.clearTimeout(timer);
    }, [sections]);

    const availW = Math.max(240, viewportSize.width - 40);
    const availH = Math.max(240, viewportSize.height - 44);
    const scale = Math.max(
        0.14,
        Math.min(availW / DESKTOP_CANVAS_WIDTH, availH / contentHeight, 0.85)
    );

    const scaledWidth = Math.round(DESKTOP_CANVAS_WIDTH * scale);
    const scaledHeight = Math.round(contentHeight * scale);

    return (
        <div
            ref={viewportRef}
            className="flex h-[calc(100vh-124px)] min-h-[520px] w-full flex-col items-center justify-center overflow-hidden bg-zinc-100/80 px-4 py-4 dark:bg-zinc-950"
        >
            <div
                style={{ width: scaledWidth, height: scaledHeight }}
                className="relative overflow-hidden rounded-xl border border-zinc-300 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-950"
            >
                <div
                    ref={contentRef}
                    style={{
                        width: DESKTOP_CANVAS_WIDTH,
                        transform: `scale(${scale})`,
                        transformOrigin: 'top left',
                    }}
                    className="pointer-events-none select-none"
                >
                    {sections.map((section) => (
                        <SectionRenderer
                            key={section.instanceId}
                            instance={section}
                            interactive={false}
                        />
                    ))}
                </div>
            </div>

            {label && (
                <div className="mt-2.5 flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span>{label}</span>
                    <span>·</span>
                    <span>{Math.round(scale * 100)}% fit</span>
                </div>
            )}
        </div>
    );
};
