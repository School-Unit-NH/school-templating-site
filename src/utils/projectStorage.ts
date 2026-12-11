import type { BuilderProjectState, BuilderStep, SectionInstance, TemplateId } from '../types';
import {
    SECTION_DEFINITION_MAP,
    TEMPLATE_MAP,
    createDefaultProjectState,
    createSectionInstance,
} from '../data/templates';

const PROJECT_STORAGE_KEY = 'wireframe-builder:project:v1';

const VALID_STEPS: BuilderStep[] = ['template', 'arrange', 'edit'];

function sanitizeSectionInstance(raw: unknown): SectionInstance | null {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;
    const definitionId = typeof obj.definitionId === 'string' ? obj.definitionId : '';
    const def = SECTION_DEFINITION_MAP[definitionId];
    if (!def) return null;

    const base = createSectionInstance(definitionId);
    const instanceId =
        typeof obj.instanceId === 'string' && obj.instanceId.trim().length > 0
            ? obj.instanceId
            : base.instanceId;

    const rawText =
        obj.textValues && typeof obj.textValues === 'object'
            ? (obj.textValues as Record<string, unknown>)
            : {};
    const textValues: Record<string, string> = {};
    for (const field of def.textFields) {
        const val = rawText[field.key];
        textValues[field.key] = typeof val === 'string' ? val : field.defaultValue;
    }

    const rawImages =
        obj.imageValues && typeof obj.imageValues === 'object'
            ? (obj.imageValues as Record<string, unknown>)
            : {};
    const imageValues: Record<string, string | null> = {};
    for (const field of def.imageFields) {
        const val = rawImages[field.key];
        imageValues[field.key] = typeof val === 'string' && val.length > 0 ? val : null;
    }

    return {
        instanceId,
        definitionId,
        textValues,
        imageValues,
    };
}

export function validateProjectState(raw: unknown): BuilderProjectState | null {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;
    const templateId =
        typeof obj.activeTemplateId === 'string' && TEMPLATE_MAP[obj.activeTemplateId as TemplateId]
            ? (obj.activeTemplateId as TemplateId)
            : 'classic-saas';

    const currentStep: BuilderStep =
        typeof obj.currentStep === 'string' && VALID_STEPS.includes(obj.currentStep as BuilderStep)
            ? (obj.currentStep as BuilderStep)
            : 'template';

    const rawSections = Array.isArray(obj.sections) ? obj.sections : [];
    const sections = rawSections
        .map(sanitizeSectionInstance)
        .filter((s): s is SectionInstance => s !== null);

    if (sections.length === 0) {
        return createDefaultProjectState(templateId);
    }

    return {
        version: 1,
        activeTemplateId: templateId,
        sections,
        currentStep,
    };
}

export function loadProjectState(): BuilderProjectState {
    try {
        const raw = localStorage.getItem(PROJECT_STORAGE_KEY);
        if (!raw) return createDefaultProjectState('classic-saas');
        const parsed = JSON.parse(raw);
        return validateProjectState(parsed) ?? createDefaultProjectState('classic-saas');
    } catch {
        return createDefaultProjectState('classic-saas');
    }
}

export function saveProjectState(state: BuilderProjectState): void {
    try {
        localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(state));
    } catch {
        // Ignore quota errors so editing remains responsive
    }
}

export function exportProjectJson(state: BuilderProjectState): void {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wireframe-${state.activeTemplateId}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export function parseImportedProjectJson(rawText: string): BuilderProjectState {
    let parsed: unknown;
    try {
        parsed = JSON.parse(rawText);
    } catch {
        throw new Error('The selected file is not valid JSON.');
    }
    const validated = validateProjectState(parsed);
    if (!validated) {
        throw new Error('This JSON file does not match the Wireframe Builder project format.');
    }
    return validated;
}
