import SEO from '../components/SEO';
import { TEMPLATE_MAP } from '../data/templates';
import { useBuilder } from '../contexts/BuilderContext';
import { BuilderHeader } from '../components/builder/BuilderHeader';
import { TemplateSelectorStep } from '../components/builder/TemplateSelectorStep';
import { SectionArrangerStep } from '../components/builder/SectionArrangerStep';
import { ContentEditorStep } from '../components/builder/ContentEditorStep';
import { SectionPickerModal } from '../components/builder/SectionPickerModal';
import { TextEditModal } from '../components/builder/TextEditModal';
import { ImagePickerModal } from '../components/builder/ImagePickerModal';
import { PreviewOverlay } from '../components/builder/PreviewOverlay';
import { SectionRenderer } from '../components/sections/SectionRenderer';

export default function HomePage() {
    const { project, isPreviewMode } = useBuilder();
    const activeTemplate = TEMPLATE_MAP[project.activeTemplateId];

    return (
        <>
            <SEO
                title={`${activeTemplate.name} Wireframe`}
                description="Modular wireframe landing page builder with 5 templates, 20 swappable sections, inline popup text editing, and a persistent image gallery."
            />

            {isPreviewMode ? (
                <main className="min-h-screen bg-white dark:bg-zinc-950">
                    {project.sections.map((section) => (
                        <SectionRenderer
                            key={section.instanceId}
                            instance={section}
                            interactive={false}
                        />
                    ))}
                    <PreviewOverlay />
                </main>
            ) : (
                <>
                    <BuilderHeader />
                    <main>
                        {project.currentStep === 'template' && <TemplateSelectorStep />}
                        {project.currentStep === 'arrange' && <SectionArrangerStep />}
                        {project.currentStep === 'edit' && <ContentEditorStep />}
                    </main>
                    <SectionPickerModal />
                    <TextEditModal />
                    <ImagePickerModal />
                </>
            )}
        </>
    );
}
