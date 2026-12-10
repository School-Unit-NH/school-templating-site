export type BuilderStep = 'template' | 'arrange' | 'edit';

export type SectionCategory = 'hero' | 'features' | 'showcase' | 'cta';

export type TemplateId =
    | 'classic-saas'
    | 'editorial-split'
    | 'bento-modular'
    | 'product-showcase'
    | 'bold-minimal';

export interface TextFieldMeta {
    key: string;
    label: string;
    defaultValue: string;
    multiline?: boolean;
}

export interface ImageFieldMeta {
    key: string;
    label: string;
    aspectHint: string;
}

export interface SectionDefinition {
    id: string;
    templateId: TemplateId;
    templateName: string;
    category: SectionCategory;
    name: string;
    description: string;
    textFields: TextFieldMeta[];
    imageFields: ImageFieldMeta[];
}

export interface SectionInstance {
    instanceId: string;
    definitionId: string;
    textValues: Record<string, string>;
    imageValues: Record<string, string | null>;
}

export interface TemplateDefinition {
    id: TemplateId;
    name: string;
    tagline: string;
    styleNote: string;
    sectionIds: [string, string, string, string];
}

export interface GalleryImage {
    id: string;
    name: string;
    dataUrl: string;
    source: 'starter' | 'upload';
    createdAt: number;
}

export interface BuilderProjectState {
    version: 1;
    activeTemplateId: TemplateId;
    sections: SectionInstance[];
    currentStep: BuilderStep;
}

export interface TextEditTarget {
    instanceId: string;
    sectionName: string;
    fieldKey: string;
    label: string;
    value: string;
    defaultValue: string;
    multiline: boolean;
}

export interface ImageEditTarget {
    instanceId: string;
    sectionName: string;
    fieldKey: string;
}

export type SectionPickerTarget =
    | {
          mode: 'swap';
          instanceId: string;
          currentDefinitionId: string;
          category: SectionCategory;
      }
    | {
          mode: 'insert';
          insertAtIndex: number;
          defaultCategory?: SectionCategory;
      };
