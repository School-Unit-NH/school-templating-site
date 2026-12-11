import React, { createContext, useContext } from 'react';
import type {
    BuilderProjectState,
    BuilderStep,
    GalleryImage,
    ImageEditTarget,
    SectionPickerTarget,
    TemplateId,
    TextEditTarget,
} from '../types';

export interface BuilderContextValue {
    project: BuilderProjectState;
    isPreviewMode: boolean;
    setIsPreviewMode: React.Dispatch<React.SetStateAction<boolean>>;
    userGallery: GalleryImage[];
    textEditTarget: TextEditTarget | null;
    imageEditTarget: ImageEditTarget | null;
    sectionPickerTarget: SectionPickerTarget | null;
    openTextEditor: (target: TextEditTarget) => void;
    closeTextEditor: () => void;
    openImagePicker: (target: ImageEditTarget) => void;
    closeImagePicker: () => void;
    openSectionPicker: (target: SectionPickerTarget) => void;
    closeSectionPicker: () => void;
    selectTemplate: (templateId: TemplateId) => void;
    setStep: (step: BuilderStep) => void;
    moveSection: (fromIndex: number, toIndex: number) => void;
    swapSection: (instanceId: string, newDefinitionId: string) => void;
    addSection: (definitionId: string, insertAtIndex: number) => void;
    duplicateSection: (instanceId: string) => void;
    deleteSection: (instanceId: string) => void;
    updateSectionText: (instanceId: string, fieldKey: string, value: string) => void;
    updateSectionImage: (instanceId: string, fieldKey: string, imageUrl: string | null) => void;
    uploadGalleryImage: (file: File) => Promise<GalleryImage>;
    deleteGalleryImage: (id: string) => Promise<void>;
    resetCurrentTemplate: () => void;
    importProject: (nextState: BuilderProjectState) => void;
}

export const BuilderContext = createContext<BuilderContextValue | null>(null);

export function useBuilder(): BuilderContextValue {
    const ctx = useContext(BuilderContext);
    if (!ctx) {
        throw new Error('useBuilder must be used within a BuilderProvider');
    }
    return ctx;
}
