import React from 'react';
import { Pencil } from 'lucide-react';
import type { SectionInstance } from '../../types';
import { SECTION_DEFINITION_MAP } from '../../data/templates';
import { useBuilder } from '../../contexts/BuilderContext';

type TextTag = 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';

interface EditableTextProps {
    instance: SectionInstance;
    fieldKey: string;
    as?: TextTag;
    className?: string;
    interactive: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({
    instance,
    fieldKey,
    as = 'span',
    className = '',
    interactive,
}) => {
    const { openTextEditor } = useBuilder();
    const def = SECTION_DEFINITION_MAP[instance.definitionId];
    const fieldMeta = def?.textFields.find((f) => f.key === fieldKey);
    const value = instance.textValues[fieldKey] ?? fieldMeta?.defaultValue ?? '';

    const Tag = as;

    if (!interactive) {
        return <Tag className={className}>{value}</Tag>;
    }

    const handleOpen = (e: React.MouseEvent | React.KeyboardEvent) => {
        e.stopPropagation();
        openTextEditor({
            instanceId: instance.instanceId,
            sectionName: def?.name ?? 'Section',
            fieldKey,
            label: fieldMeta?.label ?? fieldKey,
            value,
            defaultValue: fieldMeta?.defaultValue ?? '',
            multiline: Boolean(fieldMeta?.multiline),
        });
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen(e);
        }
    };

    return (
        <Tag
            role="button"
            tabIndex={0}
            onClick={handleOpen}
            onKeyDown={handleKeyDown}
            title={`Click to edit ${fieldMeta?.label ?? fieldKey}`}
            className={`${className} group/editable relative cursor-pointer rounded-sm outline-none transition-all hover:ring-2 hover:ring-dashed hover:ring-sky-500/80 hover:ring-offset-2 hover:ring-offset-white dark:hover:ring-offset-zinc-950 focus-visible:ring-2 focus-visible:ring-sky-500`}
        >
            {value}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-0 z-20 hidden items-center gap-1 rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-normal text-white shadow-sm group-hover/editable:inline-flex dark:bg-zinc-100 dark:text-zinc-900"
            >
                <Pencil className="h-2.5 w-2.5" />
                Edit
            </span>
        </Tag>
    );
};
