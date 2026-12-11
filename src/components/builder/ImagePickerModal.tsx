import React, { useEffect, useRef, useState } from 'react';
import {
    Check,
    Image as ImageIcon,
    Link2,
    Trash2,
    UploadCloud,
    X,
} from 'lucide-react';
import { SECTION_DEFINITION_MAP } from '../../data/templates';
import { STARTER_GALLERY } from '../../data/starterGallery';
import { useBuilder } from '../../contexts/BuilderContext';

type PickerTab = 'gallery' | 'upload' | 'url';

export const ImagePickerModal: React.FC = () => {
    const {
        project,
        imageEditTarget,
        closeImagePicker,
        updateSectionImage,
        userGallery,
        uploadGalleryImage,
        deleteGalleryImage,
    } = useBuilder();

    const [activeFieldKey, setActiveFieldKey] = useState<string>('');
    const [activeTab, setActiveTab] = useState<PickerTab>('upload');
    const [urlInput, setUrlInput] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const section = imageEditTarget
        ? project.sections.find((s) => s.instanceId === imageEditTarget.instanceId) ?? null
        : null;
    const def = section ? SECTION_DEFINITION_MAP[section.definitionId] : null;
    const imageFields = def?.imageFields ?? [];

    useEffect(() => {
        if (!imageEditTarget) return;
        setActiveFieldKey(imageEditTarget.fieldKey);
        setActiveTab('upload');
        setUrlInput('');
        setErrorMsg(null);
    }, [imageEditTarget]);

    useEffect(() => {
        if (!imageEditTarget) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeImagePicker();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [imageEditTarget, closeImagePicker]);

    if (!imageEditTarget || !section || !def) return null;

    const currentFieldKey = activeFieldKey || imageEditTarget.fieldKey;
    const currentImageUrl = section.imageValues[currentFieldKey] ?? null;

    const applyImage = (dataUrl: string) => {
        updateSectionImage(section.instanceId, currentFieldKey, dataUrl);
        closeImagePicker();
    };

    const handleFileUpload = async (file: File | undefined) => {
        if (!file) return;
        setErrorMsg(null);
        setIsUploading(true);
        try {
            const saved = await uploadGalleryImage(file);
            updateSectionImage(section.instanceId, currentFieldKey, saved.dataUrl);
            closeImagePicker();
        } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Failed to upload image.');
        } finally {
            setIsUploading(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        void handleFileUpload(file);
    };

    const handleApplyUrl = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = urlInput.trim();
        if (!trimmed) {
            setErrorMsg('Please enter an image URL.');
            return;
        }
        try {
            const parsed = new URL(trimmed);
            if (!['http:', 'https:', 'data:'].includes(parsed.protocol)) {
                setErrorMsg('URL must start with http:// or https://');
                return;
            }
        } catch {
            setErrorMsg('Please enter a valid URL (e.g. https://example.com/photo.jpg).');
            return;
        }
        applyImage(trimmed);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
            onClick={closeImagePicker}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
                    <div>
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                            {def.name}
                        </div>
                        <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                            Choose or Upload an Image
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={closeImagePicker}
                        aria-label="Close image picker"
                        className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Slot Switcher (for sections with multiple image slots) */}
                {imageFields.length > 1 && (
                    <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-6 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                            Image Slot:
                        </span>
                        {imageFields.map((field) => {
                            const selected = field.key === currentFieldKey;
                            const hasVal = Boolean(section.imageValues[field.key]);
                            return (
                                <button
                                    key={field.key}
                                    type="button"
                                    onClick={() => setActiveFieldKey(field.key)}
                                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                                        selected
                                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950'
                                            : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300'
                                    }`}
                                >
                                    <span>{field.label}</span>
                                    {hasVal && <Check className="h-3 w-3" />}
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Tabs */}
                <div className="flex items-center gap-1 border-b border-zinc-200 px-6 pt-3 dark:border-zinc-800">
                    {(
                        [
                            {
                                id: 'upload',
                                label: 'Upload Image',
                                icon: <UploadCloud className="h-3.5 w-3.5" />,
                            },
                            {
                                id: 'gallery',
                                label: `Your Gallery (${userGallery.length + STARTER_GALLERY.length})`,
                                icon: <ImageIcon className="h-3.5 w-3.5" />,
                            },
                            {
                                id: 'url',
                                label: 'Paste URL',
                                icon: <Link2 className="h-3.5 w-3.5" />,
                            },
                        ] as const
                    ).map((tab) => {
                        const active = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setErrorMsg(null);
                                }}
                                className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-semibold transition ${
                                    active
                                        ? 'border-zinc-900 text-zinc-950 dark:border-zinc-100 dark:text-white'
                                        : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
                                }`}
                            >
                                {tab.icon}
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6">
                    {errorMsg && (
                        <div className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
                            {errorMsg}
                        </div>
                    )}

                    {activeTab === 'upload' && (
                        <div className="space-y-4">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    void handleFileUpload(e.target.files?.[0]);
                                    e.target.value = '';
                                }}
                                className="hidden"
                            />
                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setIsDragging(true);
                                }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        fileInputRef.current?.click();
                                    }
                                }}
                                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition ${
                                    isDragging
                                        ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/30'
                                        : 'border-zinc-300 bg-zinc-50 hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/50 dark:hover:border-zinc-300'
                                }`}
                            >
                                <UploadCloud className="mb-3 h-10 w-10 text-zinc-500 dark:text-zinc-400" />
                                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    {isUploading
                                        ? 'Processing & saving to Your Gallery...'
                                        : 'Drop an image here, or click to browse'}
                                </p>
                                <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                    PNG, JPG, WebP, SVG, or GIF · Automatically saved to Your Gallery
                                    for reuse
                                </p>
                            </div>

                            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                                <span>Want to pick a sample or previously uploaded image?</span>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('gallery')}
                                    className="font-semibold text-zinc-950 underline underline-offset-4 dark:text-white"
                                >
                                    Browse Your Gallery →
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'gallery' && (
                        <div className="space-y-6">
                            {/* User Uploaded Images */}
                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                                        Your Uploaded Images ({userGallery.length})
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab('upload')}
                                        className="font-mono text-[11px] font-semibold text-zinc-800 underline underline-offset-4 dark:text-zinc-200"
                                    >
                                        + Upload new
                                    </button>
                                </div>

                                {userGallery.length === 0 ? (
                                    <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
                                        No personal uploads yet. Upload an image in the Upload tab
                                        and it will stay saved here for reuse across sections.
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                        {userGallery.map((item) => {
                                            const selected = currentImageUrl === item.dataUrl;
                                            return (
                                                <div
                                                    key={item.id}
                                                    className={`group relative overflow-hidden rounded-xl border-2 transition ${
                                                        selected
                                                            ? 'border-zinc-900 dark:border-zinc-100'
                                                            : 'border-zinc-200 hover:border-zinc-500 dark:border-zinc-800'
                                                    }`}
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => applyImage(item.dataUrl)}
                                                        className="block w-full text-left"
                                                    >
                                                        <div className="aspect-[16/10] bg-zinc-100 dark:bg-zinc-900">
                                                            <img
                                                                src={item.dataUrl}
                                                                alt={item.name}
                                                                className="h-full w-full object-cover"
                                                            />
                                                        </div>
                                                        <div className="truncate bg-white px-2.5 py-2 text-xs font-medium text-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                                                            {item.name}
                                                        </div>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => void deleteGalleryImage(item.id)}
                                                        title="Remove from gallery"
                                                        className="absolute right-2 top-2 rounded-lg bg-zinc-950/75 p-1.5 text-white opacity-0 transition hover:bg-red-600 group-hover:opacity-100"
                                                    >
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Starter Gallery */}
                            <div>
                                <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                                    Starter Gallery ({STARTER_GALLERY.length})
                                </h3>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {STARTER_GALLERY.map((item) => {
                                        const selected = currentImageUrl === item.dataUrl;
                                        return (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => applyImage(item.dataUrl)}
                                                className={`overflow-hidden rounded-xl border-2 text-left transition ${
                                                    selected
                                                        ? 'border-zinc-900 dark:border-zinc-100'
                                                        : 'border-zinc-200 hover:border-zinc-900 dark:border-zinc-800 dark:hover:border-zinc-300'
                                                }`}
                                            >
                                                <div className="aspect-[16/10] bg-zinc-100 dark:bg-zinc-900">
                                                    <img
                                                        src={item.dataUrl}
                                                        alt={item.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex items-center justify-between bg-white px-2.5 py-2 dark:bg-zinc-950">
                                                    <span className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
                                                        {item.name}
                                                    </span>
                                                    {selected && (
                                                        <Check className="h-3.5 w-3.5 shrink-0 text-zinc-900 dark:text-zinc-100" />
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'url' && (
                        <form onSubmit={handleApplyUrl} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="wireframe-image-url"
                                    className="mb-2 block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                                >
                                    External Image URL
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        id="wireframe-image-url"
                                        type="url"
                                        value={urlInput}
                                        onChange={(e) => setUrlInput(e.target.value)}
                                        placeholder="https://images.unsplash.com/..."
                                        className="flex-1 rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 outline-none focus:border-zinc-900 focus:bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-200"
                                    />
                                    <button
                                        type="submit"
                                        className="rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                                    >
                                        Use Image
                                    </button>
                                </div>
                            </div>

                            {urlInput.trim().startsWith('http') && (
                                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900">
                                    <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                                        Live Preview
                                    </div>
                                    <div className="aspect-[16/9] overflow-hidden rounded-lg bg-zinc-200 dark:bg-zinc-800">
                                        <img
                                            src={urlInput.trim()}
                                            alt="URL preview"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                </div>
                            )}
                        </form>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-6 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/70">
                    {currentImageUrl ? (
                        <button
                            type="button"
                            onClick={() => {
                                updateSectionImage(section.instanceId, currentFieldKey, null);
                                closeImagePicker();
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-red-900 dark:hover:text-red-400"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                            Clear Image (Wireframe Placeholder)
                        </button>
                    ) : (
                        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            Currently showing wireframe placeholder
                        </span>
                    )}

                    <button
                        type="button"
                        onClick={closeImagePicker}
                        className="rounded-lg border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};
