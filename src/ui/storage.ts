import { MAX_ARCHIVE_PHOTOS, computeStoredBytes } from '../logic/lookbook';
import type { LookbookItem, StorageUsage } from '../types';

const LEGACY_UPLOADS_KEY = 'lospatrones_lookbook_uploads_v1';
const DB_NAME = 'lospatrones_lookbook_db';
const DB_VERSION = 1;
const META_STORE = 'meta';
const FULL_STORE = 'full';

export interface StoredPhotoMeta {
  id: string;
  lookNumber: string;
  title: string;
  category: LookbookItem['category'];
  categoryLabel: string;
  summary: string;
  notes: string[];
  lighting: string;
  alt: string;
  objectPosition?: string;
  aspect: 'portrait' | 'landscape';
  bytes: number;
  isUploaded: true;
  createdAt: string;
  thumbBlob: Blob;
}

export interface SavePhotoPayload {
  meta: StoredPhotoMeta;
  fullBlob: Blob;
}

const thumbUrlCache = new Map<string, string>();
const fullUrlCache = new Map<string, string>();
let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no disponible en este navegador'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(META_STORE)) {
        const metaStore = db.createObjectStore(META_STORE, { keyPath: 'id' });
        metaStore.createIndex('by_createdAt', 'createdAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(FULL_STORE)) {
        db.createObjectStore(FULL_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error ?? new Error('No se pudo abrir la base de datos local'));
    };
  });
  return dbPromise;
}

function cacheThumbUrl(id: string, blob: Blob): string {
  const existing = thumbUrlCache.get(id);
  if (existing) return existing;
  const url = URL.createObjectURL(blob);
  thumbUrlCache.set(id, url);
  return url;
}

function revokePhotoUrls(id: string): void {
  const thumb = thumbUrlCache.get(id);
  if (thumb) {
    URL.revokeObjectURL(thumb);
    thumbUrlCache.delete(id);
  }
  const full = fullUrlCache.get(id);
  if (full) {
    URL.revokeObjectURL(full);
    fullUrlCache.delete(id);
  }
}

function revokeAllCachedUrls(): void {
  for (const url of thumbUrlCache.values()) URL.revokeObjectURL(url);
  for (const url of fullUrlCache.values()) URL.revokeObjectURL(url);
  thumbUrlCache.clear();
  fullUrlCache.clear();
}

function metaToLookbookItem(record: StoredPhotoMeta): LookbookItem {
  const thumbUrl = cacheThumbUrl(record.id, record.thumbBlob);
  return {
    id: record.id,
    lookNumber: record.lookNumber,
    title: record.title,
    category: record.category,
    categoryLabel: record.categoryLabel,
    summary: record.summary,
    notes: record.notes,
    lighting: record.lighting,
    src: thumbUrl,
    thumbSrc: thumbUrl,
    alt: record.alt,
    objectPosition: record.objectPosition ?? '50% 35%',
    aspect: record.aspect,
    bytes: record.bytes,
    isUploaded: true,
    createdAt: record.createdAt,
  };
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

async function migrateLegacyLocalStorage(): Promise<void> {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(LEGACY_UPLOADS_KEY);
  } catch {
    return;
  }
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.removeItem(LEGACY_UPLOADS_KEY);
      return;
    }

    const payloads: SavePhotoPayload[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry.id !== 'string' || typeof entry.src !== 'string') continue;
      try {
        const blob = await dataUrlToBlob(entry.src);
        payloads.push({
          meta: {
            id: entry.id,
            lookNumber: typeof entry.lookNumber === 'string' ? entry.lookNumber : '01',
            title: typeof entry.title === 'string' ? entry.title : 'Nueva lámina',
            category: entry.category ?? 'abrigos',
            categoryLabel: typeof entry.categoryLabel === 'string' ? entry.categoryLabel : 'Abrigos',
            summary: typeof entry.summary === 'string' ? entry.summary : 'Foto migrada al archivo local.',
            notes: Array.isArray(entry.notes)
              ? entry.notes
              : ['Archivo propio en alta capacidad (IndexedDB)', 'Formato editorial sin precio'],
            lighting: typeof entry.lighting === 'string' ? entry.lighting : 'Archivo personal · Los Patrones',
            alt: typeof entry.alt === 'string' ? entry.alt : 'Foto subida',
            objectPosition: typeof entry.objectPosition === 'string' ? entry.objectPosition : '50% 35%',
            aspect: entry.aspect === 'landscape' ? 'landscape' : 'portrait',
            bytes: blob.size,
            isUploaded: true,
            createdAt: typeof entry.createdAt === 'string' ? entry.createdAt : new Date().toISOString(),
            thumbBlob: blob,
          },
          fullBlob: blob,
        });
      } catch {
        // Skip unreadable legacy entry
      }
    }

    if (payloads.length > 0) {
      await saveUploadedPhotosBatch(payloads);
    }
    window.localStorage.removeItem(LEGACY_UPLOADS_KEY);
  } catch {
    // Keep legacy key untouched if migration fails unexpectedly
  }
}

export async function saveUploadedPhotosBatch(payloads: SavePhotoPayload[]): Promise<void> {
  if (payloads.length === 0) return;
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([META_STORE, FULL_STORE], 'readwrite');
    const metaStore = tx.objectStore(META_STORE);
    const fullStore = tx.objectStore(FULL_STORE);
    for (const { meta, fullBlob } of payloads) {
      metaStore.put(meta);
      fullStore.put({ id: meta.id, blob: fullBlob });
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('No se pudieron guardar las fotos en IndexedDB'));
    tx.onabort = () => reject(tx.error ?? new Error('Escritura cancelada por falta de espacio'));
  });
}

export async function loadLookbookUploads(): Promise<LookbookItem[]> {
  try {
    await migrateLegacyLocalStorage();
    const db = await openDb();
    const records = await new Promise<StoredPhotoMeta[]>((resolve, reject) => {
      const tx = db.transaction(META_STORE, 'readonly');
      const req = tx.objectStore(META_STORE).getAll();
      req.onsuccess = () => resolve((req.result ?? []) as StoredPhotoMeta[]);
      req.onerror = () => reject(req.error ?? new Error('No se pudieron leer las fotos guardadas'));
    });

    records.sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
    return records.map(metaToLookbookItem);
  } catch {
    return [];
  }
}

export async function getFullPhotoUrl(id: string): Promise<string | null> {
  const cached = fullUrlCache.get(id);
  if (cached) return cached;
  try {
    const db = await openDb();
    const record = await new Promise<{ id: string; blob: Blob } | undefined>((resolve, reject) => {
      const tx = db.transaction(FULL_STORE, 'readonly');
      const req = tx.objectStore(FULL_STORE).get(id);
      req.onsuccess = () => resolve(req.result as { id: string; blob: Blob } | undefined);
      req.onerror = () => reject(req.error);
    });
    if (!record?.blob) return null;
    const url = URL.createObjectURL(record.blob);
    fullUrlCache.set(id, url);
    return url;
  } catch {
    return null;
  }
}

export async function deleteUploadedPhoto(id: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([META_STORE, FULL_STORE], 'readwrite');
      tx.objectStore(META_STORE).delete(id);
      tx.objectStore(FULL_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    revokePhotoUrls(id);
  }
}

export async function clearAllUploadedPhotos(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([META_STORE, FULL_STORE], 'readwrite');
      tx.objectStore(META_STORE).clear();
      tx.objectStore(FULL_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    revokeAllCachedUrls();
  }
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) {
      return await navigator.storage.persist();
    }
    return false;
  } catch {
    return false;
  }
}

export async function estimateStorageUsage(uploadedItems: LookbookItem[]): Promise<StorageUsage> {
  const usedBytes = computeStoredBytes(uploadedItems);
  let quotaBytes: number | null = null;
  let persisted = false;

  try {
    if (navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      if (typeof est.quota === 'number' && est.quota > 0) quotaBytes = est.quota;
    }
    if (navigator.storage?.persisted) {
      persisted = await navigator.storage.persisted();
    }
  } catch {
    // Ignore unsupported StorageManager APIs
  }

  return {
    count: uploadedItems.length,
    maxPhotos: MAX_ARCHIVE_PHOTOS,
    usedBytes,
    quotaBytes,
    persisted,
  };
}

export function createItemFromPayload(payload: SavePhotoPayload): LookbookItem {
  return metaToLookbookItem(payload.meta);
}
