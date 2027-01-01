export type LookbookCategory = 'todo' | 'abrigos' | 'conjuntos' | 'calzado' | 'bufandas' | 'bolsos' | 'accesorios';

export interface LookbookCategoryMeta {
  id: LookbookCategory;
  label: string;
}

export interface LookbookItem {
  id: string;
  lookNumber: string;
  title: string;
  category: Exclude<LookbookCategory, 'todo'>;
  categoryLabel: string;
  summary: string;
  notes: string[];
  lighting: string;
  src: string;
  thumbSrc?: string;
  alt: string;
  objectPosition?: string;
  aspect: 'portrait' | 'landscape';
  bytes?: number;
  featured?: boolean;
  isUploaded?: boolean;
  createdAt?: string;
}

export interface UploadDraft {
  id: string;
  previewUrl: string;
  thumbBlob: Blob;
  fullBlob: Blob;
  aspect: 'portrait' | 'landscape';
  bytes: number;
  name: string;
}

export interface StorageUsage {
  count: number;
  maxPhotos: number;
  usedBytes: number;
  quotaBytes: number | null;
  persisted: boolean;
}

export interface UploadProgress {
  current: number;
  total: number;
}
