import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type {
    BuilderProjectState,
    BuilderStep,
    GalleryImage,
    ImageEditTarget,
    SectionPickerTarget,
    TemplateId,
    TextEditTarget,
} from '../types';
import {
    SECTION_DEFINITION_MAP,
    createDefaultProjectState,
    createSectionInstance,
} from '../data/templates';
import { loadProjectState, saveProjectState } from '../utils/projectStorage';
import {
    deleteUserGalleryImage,
    loadUserGallery,
    saveUploadedImage,
} from '../utils/galleryStorage';
import { BuilderContext, type BuilderContextValue } from './BuilderContext';

export function BuilderProvider({ children }: { children: React.ReactNode }) {
    const [project, setProject] = useState<BuilderProjectState>(() => loadProjectState());
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const [userGallery, setUserGallery] = useState<GalleryImage[]>([]);
    const [textEditTarget, setTextEditTarget] = useState<TextEditTarget | null>(null);
    const [imageEditTarget, setImageEditTarget] = useState<ImageEditTarget | null>(null);
    const [sectionPickerTarget, setSectionPickerTarget] = useState<SectionPickerTarget | null>(
        null
    );

    useEffect(() => {
        saveProjectState(project);
    }, [project]);

    useEffect(() => {
        let active = true;
        loadUserGallery().then((items) => {
            if (active) setUserGallery(items);
        });
        return () => {
            active = false;
        };
    }, []);

    const selectTemplate = useCallback((templateId: TemplateId) => {
        setProject((prev) => ({
            ...createDefaultProjectState(templateId),
            currentStep: prev.currentStep,
        }));
    }, []);

    const setStep = useCallback((step: BuilderStep) => {
        setTextEditTarget(null);
        setImageEditTarget(null);
        setSectionPickerTarget(null);
        setProject((prev) => ({ ...prev, currentStep: step }));
    }, []);

    const moveSection = useCallback((fromIndex: number, toIndex: number) => {
        setProject((prev) => {
            if (
                fromIndex === toIndex ||
                fromIndex < 0 ||
                toIndex < 0 ||
                fromIndex >= prev.sections.length ||
                toIndex >= prev.sections.length
            ) {
                return prev;
            }
            const next = [...prev.sections];
            const [moved] = next.splice(fromIndex, 1);
            next.splice(toIndex, 0, moved);
            return { ...prev, sections: next };
        });
    }, []);

    const swapSection = useCallback((instanceId: string, newDefinitionId: string) => {
        setProject((prev) => {
            const idx = prev.sections.findIndex((s) => s.instanceId === instanceId);
            if (idx === -1) return prev;
            const oldInstance = prev.sections[idx];
            const oldDef = SECTION_DEFINITION_MAP[oldInstance.definitionId];
            const newInstance = createSectionInstance(newDefinitionId);
            const newDef = SECTION_DEFINITION_MAP[newDefinitionId];

            if (oldDef && newDef) {
                for (const field of newDef.textFields) {
                    const oldField = oldDef.textFields.find((f) => f.key === field.key);
                    if (
                        oldField &&
                        oldInstance.textValues[field.key] &&
                        oldInstance.textValues[field.key] !== oldField.defaultValue
                    ) {
                        newInstance.textValues[field.key] = oldInstance.textValues[field.key];
                    }
                }
                for (const imgField of newDef.imageFields) {
                    const oldVal = oldInstance.imageValues[imgField.key];
                    if (oldVal) {
                        newInstance.imageValues[imgField.key] = oldVal;
                    }
                }
            }

            const next = [...prev.sections];
            next[idx] = { ...newInstance, instanceId: oldInstance.instanceId };
            return { ...prev, sections: next };
        });
        setSectionPickerTarget(null);
    }, []);

    const addSection = useCallback((definitionId: string, insertAtIndex: number) => {
        setProject((prev) => {
            const next = [...prev.sections];
            const clampedIndex = Math.max(0, Math.min(insertAtIndex, next.length));
            next.splice(clampedIndex, 0, createSectionInstance(definitionId));
            return { ...prev, sections: next };
        });
        setSectionPickerTarget(null);
    }, []);

    const duplicateSection = useCallback((instanceId: string) => {
        setProject((prev) => {
            const idx = prev.sections.findIndex((s) => s.instanceId === instanceId);
            if (idx === -1) return prev;
            const source = prev.sections[idx];
            const clone = {
                ...source,
                instanceId: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                textValues: { ...source.textValues },
                imageValues: { ...source.imageValues },
            };
            const next = [...prev.sections];
            next.splice(idx + 1, 0, clone);
            return { ...prev, sections: next };
        });
    }, []);

    const deleteSection = useCallback((instanceId: string) => {
        setProject((prev) => {
            if (prev.sections.length <= 1) return prev;
            return {
                ...prev,
                sections: prev.sections.filter((s) => s.instanceId !== instanceId),
            };
        });
    }, []);

    const updateSectionText = useCallback(
        (instanceId: string, fieldKey: string, value: string) => {
            setProject((prev) => ({
                ...prev,
                sections: prev.sections.map((section) =>
                    section.instanceId === instanceId
                        ? {
                              ...section,
                              textValues: { ...section.textValues, [fieldKey]: value },
                          }
                        : section
                ),
            }));
        },
        []
    );

    const updateSectionImage = useCallback(
        (instanceId: string, fieldKey: string, imageUrl: string | null) => {
            setProject((prev) => ({
                ...prev,
                sections: prev.sections.map((section) =>
                    section.instanceId === instanceId
                        ? {
                              ...section,
                              imageValues: { ...section.imageValues, [fieldKey]: imageUrl },
                          }
                        : section
                ),
            }));
        },
        []
    );

    const uploadGalleryImage = useCallback(async (file: File) => {
        const saved = await saveUploadedImage(file);
        setUserGallery((prev) => [saved, ...prev]);
        return saved;
    }, []);

    const deleteGalleryImage = useCallback(async (id: string) => {
        await deleteUserGalleryImage(id);
        setUserGallery((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const resetCurrentTemplate = useCallback(() => {
        setProject((prev) => ({
            ...createDefaultProjectState(prev.activeTemplateId),
            currentStep: prev.currentStep,
        }));
    }, []);

    const importProject = useCallback((nextState: BuilderProjectState) => {
        setProject(nextState);
        setIsPreviewMode(false);
    }, []);

    const value = useMemo<BuilderContextValue>(
        () => ({
            project,
            isPreviewMode,
            setIsPreviewMode,
            userGallery,
            textEditTarget,
            imageEditTarget,
            sectionPickerTarget,
            openTextEditor: setTextEditTarget,
            closeTextEditor: () => setTextEditTarget(null),
            openImagePicker: setImageEditTarget,
            closeImagePicker: () => setImageEditTarget(null),
            openSectionPicker: setSectionPickerTarget,
            closeSectionPicker: () => setSectionPickerTarget(null),
            selectTemplate,
            setStep,
            moveSection,
            swapSection,
            addSection,
            duplicateSection,
            deleteSection,
            updateSectionText,
            updateSectionImage,
            uploadGalleryImage,
            deleteGalleryImage,
            resetCurrentTemplate,
            importProject,
        }),
        [
            project,
            isPreviewMode,
            userGallery,
            textEditTarget,
            imageEditTarget,
            sectionPickerTarget,
            selectTemplate,
            setStep,
            moveSection,
            swapSection,
            addSection,
            duplicateSection,
            deleteSection,
            updateSectionText,
            updateSectionImage,
            uploadGalleryImage,
            deleteGalleryImage,
            resetCurrentTemplate,
            importProject,
        ]
    );

    return <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>;
}
