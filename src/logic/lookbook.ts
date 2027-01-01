import type { LookbookCategory, LookbookItem } from '../types';

export const CATEGORY_LABELS: Record<Exclude<LookbookCategory, 'todo'>, string> = {
  abrigos: 'Chaquetas',
  conjuntos: 'Conjuntos',
  calzado: 'Calzado',
  bufandas: 'Bufandas',
  bolsos: 'Bolsos',
  accesorios: 'Accesorios',
};

export const MAX_ARCHIVE_PHOTOS = 2000;
export const LOOKBOOK_PAGE_SIZE = 24;
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

export function mergeLookbookItems(uploaded: LookbookItem[], base: LookbookItem[]): LookbookItem[] {
  return [...uploaded, ...base];
}

export function filterLookbook(items: LookbookItem[], category: LookbookCategory): LookbookItem[] {
  if (category === 'todo') return items;
  return items.filter((item) => item.category === category);
}

export function paginateLookbook(
  items: LookbookItem[],
  limit: number
): { visible: LookbookItem[]; remaining: number; hasMore: boolean } {
  const safeLimit = Math.max(1, Math.floor(limit));
  const visible = items.slice(0, safeLimit);
  const remaining = Math.max(0, items.length - visible.length);
  return { visible, remaining, hasMore: remaining > 0 };
}

export function countLookbookByCategory(items: LookbookItem[]): Record<LookbookCategory, number> {
  const counts: Record<LookbookCategory, number> = {
    todo: items.length,
    abrigos: 0,
    conjuntos: 0,
    calzado: 0,
    bufandas: 0,
    bolsos: 0,
    accesorios: 0,
  };
  for (const item of items) {
    counts[item.category] += 1;
  }
  return counts;
}

export function stepLookIndex(currentIndex: number, total: number, delta: number): number {
  if (total <= 0) return -1;
  if (currentIndex < 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

export function getRemainingSlots(
  currentUploadedCount: number,
  maxPhotos = MAX_ARCHIVE_PHOTOS
): number {
  return Math.max(0, maxPhotos - Math.max(0, currentUploadedCount));
}

export function computeStoredBytes(items: LookbookItem[]): number {
  let total = 0;
  for (const item of items) {
    if (item.isUploaded && typeof item.bytes === 'number' && Number.isFinite(item.bytes)) {
      total += Math.max(0, item.bytes);
    }
  }
  return total;
}

export function formatBytes(bytes: number): string {
  const safe = Math.max(0, bytes);
  if (safe === 0) return '0 KB';
  if (safe < 1024 * 1024) {
    const kb = Math.max(1, Math.round(safe / 1024));
    return `${kb} KB`;
  }
  if (safe < 1024 * 1024 * 1024) {
    const mb = safe / (1024 * 1024);
    return `${mb.toFixed(mb >= 100 ? 0 : 1).replace('.', ',')} MB`;
  }
  const gb = safe / (1024 * 1024 * 1024);
  return `${gb.toFixed(2).replace('.', ',')} GB`;
}

export function formatPhotoCount(count: number): string {
  return count.toLocaleString('es-ES');
}

export function validateImageFile(file: { type: string; size: number; name?: string }): string | null {
  if (!file.type || !file.type.startsWith('image/')) {
    return file.name
      ? `"${file.name}" no es una imagen válida (usa JPG, PNG o WebP).`
      : 'Selecciona únicamente archivos de imagen (JPG, PNG o WebP).';
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return file.name
      ? `"${file.name}" supera el límite de 20 MB.`
      : 'La imagen supera el límite de 20 MB.';
  }
  return null;
}

export function cleanTitleFromFilename(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '');
  const normalized = withoutExt.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!normalized) return 'Nueva lámina';
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function createUploadedLook(
  src: string,
  title: string,
  category: Exclude<LookbookCategory, 'todo'>,
  existingCount: number,
  summary = '',
  options?: {
    id?: string;
    aspect?: 'portrait' | 'landscape';
    bytes?: number;
    thumbSrc?: string;
  }
): LookbookItem {
  const cleanTitle = title.trim() || 'Nueva lámina';
  const cleanSummary = summary.trim() || 'Fotografía añadida al archivo personal sin precio.';
  const lookNumber = String(existingCount + 1).padStart(2, '0');
  const id = options?.id ?? `upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  return {
    id,
    lookNumber,
    title: cleanTitle,
    category,
    categoryLabel: CATEGORY_LABELS[category],
    summary: cleanSummary,
    notes: ['Archivo propio en alta capacidad (IndexedDB)', 'Formato editorial sin precio'],
    lighting: 'Archivo personal · Los Patrones',
    src,
    thumbSrc: options?.thumbSrc ?? src,
    alt: cleanTitle,
    objectPosition: '50% 35%',
    aspect: options?.aspect ?? 'portrait',
    bytes: options?.bytes,
    isUploaded: true,
    createdAt: new Date().toISOString(),
  };
}

export function removeLookById(items: LookbookItem[], id: string): LookbookItem[] {
  return items.filter((item) => item.id !== id);
}
