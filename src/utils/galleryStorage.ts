import type { GalleryImage } from '../types';

const DB_NAME = 'wireframe-builder-db';
const DB_VERSION = 1;
const STORE_NAME = 'gallery';
const FALLBACK_KEY = 'wireframe-builder:gallery-fallback:v1';

function openGalleryDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
            reject(new Error('IndexedDB unavailable'));
            return;
        }
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id' });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
    });
}

function readFallbackGallery(): GalleryImage[] {
    try {
        const raw = localStorage.getItem(FALLBACK_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeFallbackGallery(items: GalleryImage[]): void {
    try {
        localStorage.setItem(FALLBACK_KEY, JSON.stringify(items));
    } catch {
        // Storage quota exceeded in fallback mode
    }
}

export async function loadUserGallery(): Promise<GalleryImage[]> {
    try {
        const db = await openGalleryDB();
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const req = store.getAll();
            req.onsuccess = () => {
                const items = (req.result as GalleryImage[]).sort(
                    (a, b) => b.createdAt - a.createdAt
                );
                resolve(items);
            };
            req.onerror = () => reject(req.error);
        });
    } catch {
        return readFallbackGallery();
    }
}

function fileToOptimizedDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read file'));
        reader.onload = () => {
            const rawDataUrl = String(reader.result ?? '');
            if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
                resolve(rawDataUrl);
                return;
            }

            const img = new Image();
            img.onload = () => {
                const maxDim = 1600;
                const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
                const width = Math.max(1, Math.round(img.width * scale));
                const height = Math.max(1, Math.round(img.height * scale));
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    resolve(rawDataUrl);
                    return;
                }
                ctx.drawImage(img, 0, 0, width, height);
                const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
                resolve(canvas.toDataURL(outputType, 0.86));
            };
            img.onerror = () => resolve(rawDataUrl);
            img.src = rawDataUrl;
        };
        reader.readAsDataURL(file);
    });
}

export async function saveUploadedImage(file: File): Promise<GalleryImage> {
    if (!file.type.startsWith('image/')) {
        throw new Error('Please choose a valid image file (PNG, JPG, WebP, SVG, or GIF).');
    }

    const dataUrl = await fileToOptimizedDataUrl(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '') || 'Uploaded Image';
    const record: GalleryImage = {
        id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: cleanName,
        dataUrl,
        source: 'upload',
        createdAt: Date.now(),
    };

    try {
        const db = await openGalleryDB();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(record);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {
        const current = readFallbackGallery();
        writeFallbackGallery([record, ...current]);
    }

    return record;
}

export async function deleteUserGalleryImage(id: string): Promise<void> {
    try {
        const db = await openGalleryDB();
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).delete(id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch {
        const current = readFallbackGallery().filter((item) => item.id !== id);
        writeFallbackGallery(current);
    }
}
