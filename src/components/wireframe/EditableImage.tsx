import React from 'react';
import { ImagePlus, RefreshCw } from 'lucide-react';
import type { SectionInstance } from '../../types';
import { SECTION_DEFINITION_MAP } from '../../data/templates';
import { useBuilder } from '../../contexts/BuilderContext';

interface EditableImageProps {
    instance: SectionInstance;
    fieldKey: string;
    interactive: boolean;
    className?: string;
    roundedClass?: string;
}

export const EditableImage: React.FC<EditableImageProps> = ({
    instance,
    fieldKey,
    interactive,
    className = 'aspect-[16/9]',
    roundedClass = 'rounded-xl',
}) => {
    const { openImagePicker } = useBuilder();
    const def = SECTION_DEFINITION_MAP[instance.definitionId];
    const meta = def?.imageFields.find((f) => f.key === fieldKey);
    const imageUrl = instance.imageValues[fieldKey] ?? null;

    const handleOpen = (e: React.MouseEvent) => {
        if (!interactive) return;
        e.stopPropagation();
        openImagePicker({
            instanceId: instance.instanceId,
            sectionName: def?.name ?? 'Section',
            fieldKey,
        });
    };

    return (
        <div
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            onClick={handleOpen}
            onKeyDown={(e) => {
                if (!interactive) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openImagePicker({
                        instanceId: instance.instanceId,
                        sectionName: def?.name ?? 'Section',
                        fieldKey,
                    });
                }
            }}
            className={`group/img relative w-full overflow-hidden border border-dashed border-zinc-400 bg-zinc-100/80 dark:border-zinc-700 dark:bg-zinc-900/70 ${roundedClass} ${className} ${
                interactive
                    ? 'cursor-pointer transition-all hover:border-sky-500 hover:ring-2 hover:ring-sky-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500'
                    : ''
            }`}
        >
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={meta?.label ?? 'Section visual'}
                    className="h-full w-full object-cover"
                />
            ) : (
                <div className="wireframe-cross relative flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <div className="z-10 flex flex-col items-center gap-1.5 rounded-lg border border-zinc-300 bg-white/95 px-4 py-2.5 shadow-sm dark:border-zinc-700 dark:bg-zinc-950/95">
                        <ImagePlus className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                            {meta?.label ?? 'Image Slot'}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                            {interactive
                                ? 'Click to upload or pick from gallery'
                                : meta?.aspectHint ?? 'Wireframe Placeholder'}
                        </span>
                    </div>
                </div>
            )}

            {interactive && (
                <div
                    className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                        imageUrl
                            ? 'bg-zinc-950/45 opacity-0 group-hover/img:opacity-100'
                            : 'bg-sky-500/5 opacity-0 group-hover/img:opacity-100'
                    }`}
                >
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-zinc-900 shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                        {imageUrl ? (
                            <>
                                <RefreshCw className="h-3.5 w-3.5" />
                                Change Image
                            </>
                        ) : (
                            <>
                                <ImagePlus className="h-3.5 w-3.5" />
                                Upload / Gallery
                            </>
                        )}
                    </span>
                </div>
            )}
        </div>
    );
};
