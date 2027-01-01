import { HERO_PHOTO_SRC, LOOKBOOK_ITEMS } from './data/lookbook';
import {
  CATEGORY_LABELS,
  LOOKBOOK_PAGE_SIZE,
  MAX_ARCHIVE_PHOTOS,
  cleanTitleFromFilename,
  filterLookbook,
  formatPhotoCount,
  getRemainingSlots,
  mergeLookbookItems,
  removeLookById,
  stepLookIndex,
  validateImageFile,
} from './logic/lookbook';
import {
  buildLookSharePayload,
  buildLookbookSharePayload,
  buildShareCaption,
  resolveShareUrl,
} from './logic/share';
import type { LookbookCategory, LookbookItem, UploadDraft } from './types';
import {
  type AppState,
  renderArchiveSection,
  renderEditionBand,
  renderFooter,
  renderHeader,
  renderHero,
  renderLightbox,
  renderLookbookSection,
  renderMarqueeDivider,
  renderMobileNav,
  renderOfflineBanner,
  renderShareDrawer,
  renderUploadDrawer,
} from './ui/render';
import {
  type SavePhotoPayload,
  clearAllUploadedPhotos,
  createItemFromPayload,
  deleteUploadedPhoto,
  estimateStorageUsage,
  getFullPhotoUrl,
  loadLookbookUploads,
  requestPersistentStorage,
  saveUploadedPhotosBatch,
} from './ui/storage';

const root = document.getElementById('app');
const overlayRoot = document.getElementById('overlay-root');
const toastRoot = document.getElementById('toast-root');

if (!root || !overlayRoot || !toastRoot) {
  throw new Error('Contenedores principales no encontrados en index.html');
}

let uploadedLooks: LookbookItem[] = [];
let lastFocus: HTMLElement | null = null;
let toastTimer: number | null = null;
let prefersWebp: boolean | null = null;

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredInstallPrompt: BeforeInstallPromptEvent | null = null;
let swipeStartX = 0;
let swipeStartY = 0;
let swipeActive = false;

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return window.matchMedia?.('(display-mode: standalone)').matches === true || nav.standalone === true;
}

const state: AppState = {
  items: [...LOOKBOOK_ITEMS],
  category: 'todo',
  visibleLimit: LOOKBOOK_PAGE_SIZE,
  activeLookId: null,
  activeFullSrc: null,
  activeDrawer: 'none',
  shareLookId: null,
  uploadDrafts: [],
  uploadTitle: '',
  uploadCategory: 'abrigos',
  uploadSummary: '',
  uploadError: null,
  uploadProgress: null,
  confirmClearOpen: false,
  storageUsage: {
    count: 0,
    maxPhotos: MAX_ARCHIVE_PHOTOS,
    usedBytes: 0,
    quotaBytes: null,
    persisted: false,
  },
  installPromptReady: false,
  isStandalone: detectStandaloneMode(),
  isOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
};

function showToast(message: string): void {
  if (!toastRoot) return;
  toastRoot.innerHTML = `<div class="toast" role="status" aria-live="polite">${message}</div>`;
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    if (toastRoot) toastRoot.innerHTML = '';
  }, 2800);
}

function bindImageFallbacks(container: HTMLElement): void {
  container.querySelectorAll<HTMLImageElement>('img[data-fallback-img]').forEach((img) => {
    const markBroken = () => {
      img.classList.add('is-broken');
      img.parentElement?.querySelector('.img-fallback')?.classList.add('is-visible');
    };
    if (img.complete && img.naturalWidth === 0) {
      markBroken();
    } else {
      img.addEventListener('error', markBroken, { once: true });
    }
  });
}

function syncScrollLock(): void {
  const locked = state.activeLookId !== null || state.activeDrawer !== 'none';
  document.body.classList.toggle('has-overlay', locked);
}

function renderOverlays(): void {
  if (!overlayRoot) return;
  overlayRoot.innerHTML = [
    renderLightbox(state),
    renderUploadDrawer(state),
    renderShareDrawer(state),
    state.activeDrawer === 'mobile-nav' ? renderMobileNav() : '',
  ].join('');
  bindImageFallbacks(overlayRoot);
  syncScrollLock();
}

function renderPage(): void {
  if (!root) return;
  root.innerHTML = `
    <a href="#lookbook" class="skip-link">Saltar al lookbook</a>
    ${renderHeader()}
    <div id="offline-banner-root">${renderOfflineBanner(state)}</div>
    <main id="main-content">
      ${renderHero(state)}
      ${renderMarqueeDivider()}
      ${renderLookbookSection(state)}
      ${renderEditionBand()}
      ${renderArchiveSection(state)}
    </main>
    ${renderFooter()}
  `;
  bindImageFallbacks(root);
  renderOverlays();
}

function updateOfflineBanner(): void {
  const host = document.getElementById('offline-banner-root');
  if (host) host.innerHTML = renderOfflineBanner(state);
}

async function triggerInstallPrompt(): Promise<void> {
  if (!deferredInstallPrompt) {
    showToast('Usa el menú del navegador para añadir a tu pantalla de inicio.');
    return;
  }
  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  state.installPromptReady = false;
  try {
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === 'accepted') {
      state.isStandalone = true;
      showToast('Lookbook añadido a tu pantalla de inicio.');
    }
  } catch {
    // Ignore dismissed prompt errors
  }
  if (state.activeDrawer === 'share') renderOverlays();
}

function registerServiceWorker(): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  if (!window.location.protocol.startsWith('http')) return;
  window.addEventListener(
    'load',
    () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // Silent fallback when SW is unavailable in restricted previews
      });
    },
    { once: true }
  );
}

function updateLookbookAndArchive(): void {
  const section = document.getElementById('lookbook');
  if (!section) {
    renderPage();
    return;
  }
  const tmp = document.createElement('div');
  tmp.innerHTML = renderLookbookSection(state);
  const next = tmp.firstElementChild as HTMLElement | null;
  if (next) {
    section.replaceWith(next);
    bindImageFallbacks(next);
  }
  const archive = document.getElementById('archivo');
  if (archive) {
    const tmpArchive = document.createElement('div');
    tmpArchive.innerHTML = renderArchiveSection(state);
    const nextArchive = tmpArchive.firstElementChild as HTMLElement | null;
    if (nextArchive) archive.replaceWith(nextArchive);
  }
  const countNode = document.querySelector('.hero-strip-item .mono-num');
  if (countNode) countNode.textContent = String(state.items.length).padStart(2, '0');
}

async function refreshStorageUsage(): Promise<void> {
  state.storageUsage = await estimateStorageUsage(uploadedLooks);
  const archive = document.getElementById('archivo');
  if (archive) {
    const tmpArchive = document.createElement('div');
    tmpArchive.innerHTML = renderArchiveSection(state);
    const nextArchive = tmpArchive.firstElementChild as HTMLElement | null;
    if (nextArchive) archive.replaceWith(nextArchive);
  }
  if (state.activeDrawer === 'upload') renderOverlays();
}

function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function revokeDraftUrls(drafts: UploadDraft[]): void {
  for (const draft of drafts) {
    URL.revokeObjectURL(draft.previewUrl);
  }
}

function closeOverlays(): void {
  if (state.uploadProgress) return;
  if (state.activeLookId === null && state.activeDrawer === 'none') return;
  state.activeLookId = null;
  state.activeFullSrc = null;
  state.activeDrawer = 'none';
  state.shareLookId = null;
  state.uploadError = null;
  renderOverlays();
  if (lastFocus && document.body.contains(lastFocus)) {
    lastFocus.focus();
    lastFocus = null;
  }
}

function hydrateActiveFullPhoto(lookId: string): void {
  const item = state.items.find((i) => i.id === lookId);
  if (!item?.isUploaded) {
    state.activeFullSrc = null;
    return;
  }
  void getFullPhotoUrl(lookId).then((fullUrl) => {
    if (!fullUrl || state.activeLookId !== lookId) return;
    state.activeFullSrc = fullUrl;
    const img = overlayRoot?.querySelector<HTMLImageElement>('[data-lightbox-img]');
    if (img) img.src = fullUrl;
  });
}

function openLook(lookId: string, trigger?: HTMLElement | null): void {
  lastFocus = trigger ?? (document.activeElement as HTMLElement | null);
  state.activeDrawer = 'none';
  state.shareLookId = null;
  state.activeLookId = lookId;
  state.activeFullSrc = null;
  renderOverlays();
  overlayRoot?.querySelector<HTMLButtonElement>('.dialog-close')?.focus();
  hydrateActiveFullPhoto(lookId);
}

function openDrawer(drawer: 'upload' | 'share' | 'mobile-nav', trigger?: HTMLElement | null, shareLookId: string | null = null): void {
  lastFocus = trigger ?? (document.activeElement as HTMLElement | null);
  state.activeLookId = null;
  state.activeFullSrc = null;
  state.activeDrawer = drawer;
  state.shareLookId = drawer === 'share' ? shareLookId : null;
  if (drawer === 'upload') state.uploadError = null;
  renderOverlays();
  overlayRoot?.querySelector<HTMLElement>('.icon-close')?.focus();
}

function getCurrentShareContext() {
  const baseUrl = resolveShareUrl(window.location.href, window.location.hostname);
  const targetLook = state.shareLookId
    ? state.items.find((i) => i.id === state.shareLookId) ?? null
    : null;
  const payload = targetLook
    ? buildLookSharePayload(targetLook, baseUrl)
    : buildLookbookSharePayload(state.items.length, baseUrl);
  return { targetLook, payload };
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to hidden textarea selection
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

async function fetchShareImageBlob(targetLook: LookbookItem | null): Promise<{ blob: Blob; filename: string } | null> {
  try {
    let url = HERO_PHOTO_SRC;
    let baseName = 'los-patrones-lookbook';
    if (targetLook) {
      baseName = `los-patrones-look-${targetLook.lookNumber}`;
      if (targetLook.isUploaded) {
        url = (await getFullPhotoUrl(targetLook.id)) ?? targetLook.thumbSrc ?? targetLook.src;
      } else {
        url = targetLook.src;
      }
    }
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const ext = blob.type.includes('webp') ? 'webp' : blob.type.includes('png') ? 'png' : 'jpg';
    return { blob, filename: `${baseName}.${ext}` };
  } catch {
    return null;
  }
}

async function triggerShareDownload(): Promise<void> {
  const { targetLook } = getCurrentShareContext();
  const asset = await fetchShareImageBlob(targetLook);
  if (!asset) {
    showToast('No se pudo preparar la imagen para descargar.');
    return;
  }
  const objectUrl = URL.createObjectURL(asset.blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = asset.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  showToast('Imagen descargada para compartir.');
}

async function triggerNativeShare(): Promise<void> {
  if (typeof navigator.share !== 'function') {
    showToast('Usa los botones de red social o copia el enlace.');
    return;
  }
  const { targetLook, payload } = getCurrentShareContext();
  try {
    const shareData: ShareData = {
      title: payload.title,
      text: payload.text,
      url: payload.url,
    };
    if (typeof navigator.canShare === 'function') {
      const asset = await fetchShareImageBlob(targetLook);
      if (asset) {
        const file = new File([asset.blob], asset.filename, {
          type: asset.blob.type || 'image/jpeg',
        });
        if (navigator.canShare({ files: [file] })) {
          shareData.files = [file];
        }
      }
    }
    await navigator.share(shareData);
    showToast('Compartido.');
  } catch (err) {
    if ((err as DOMException)?.name === 'AbortError') return;
    showToast('No se pudo abrir el menú nativo. Prueba un enlace directo.');
  }
}

function stepActiveLook(delta: number): void {
  if (!state.activeLookId) return;
  const visible = filterLookbook(state.items, state.category);
  const pool = visible.some((item) => item.id === state.activeLookId) ? visible : state.items;
  const idx = pool.findIndex((item) => item.id === state.activeLookId);
  const next = stepLookIndex(idx, pool.length, delta);
  if (next >= 0 && pool[next]) {
    state.activeLookId = pool[next].id;
    state.activeFullSrc = null;
    renderOverlays();
    hydrateActiveFullPhoto(pool[next].id);
  }
}

function detectWebpSupport(): boolean {
  if (prefersWebp !== null) return prefersWebp;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    prefersWebp = canvas.toDataURL('image/webp').startsWith('data:image/webp');
  } catch {
    prefersWebp = false;
  }
  return prefersWebp;
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('No se pudo comprimir la imagen'));
      },
      mime,
      quality
    );
  });
}

async function renderResizedBlob(
  source: HTMLImageElement,
  maxDim: number,
  quality: number
): Promise<Blob> {
  const largest = Math.max(source.naturalWidth, source.naturalHeight);
  const scale = largest > maxDim ? maxDim / largest : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(source.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(source.naturalHeight * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto canvas no disponible');
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const mime = detectWebpSupport() ? 'image/webp' : 'image/jpeg';
  return canvasToBlob(canvas, mime, quality);
}

function loadHtmlImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo decodificar la imagen'));
    img.src = url;
  });
}

async function compressFileToDraft(file: File): Promise<UploadDraft> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadHtmlImage(objectUrl);
    const aspect: 'portrait' | 'landscape' =
      img.naturalWidth >= img.naturalHeight ? 'landscape' : 'portrait';
    const [thumbBlob, fullBlob] = await Promise.all([
      renderResizedBlob(img, 640, 0.76),
      renderResizedBlob(img, 1440, 0.82),
    ]);
    const previewUrl = URL.createObjectURL(thumbBlob);
    return {
      id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      previewUrl,
      thumbBlob,
      fullBlob,
      aspect,
      bytes: thumbBlob.size + fullBlob.size,
      name: cleanTitleFromFilename(file.name),
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function handleFiles(files: FileList | File[]): Promise<void> {
  const list = Array.from(files);
  if (list.length === 0) return;

  const remaining = Math.max(0, getRemainingSlots(uploadedLooks.length) - state.uploadDrafts.length);
  if (remaining <= 0) {
    state.uploadError = `Alcanzaste el límite de ${formatPhotoCount(MAX_ARCHIVE_PHOTOS)} fotos. Elimina alguna para añadir más.`;
    if (state.activeDrawer === 'upload') renderOverlays();
    return;
  }

  let firstError: string | null = null;
  const accepted = list.slice(0, remaining);
  if (list.length > remaining) {
    firstError = `Solo caben ${formatPhotoCount(remaining)} fotos más (límite de ${formatPhotoCount(MAX_ARCHIVE_PHOTOS)}).`;
  }

  for (let i = 0; i < accepted.length; i += 1) {
    const file = accepted[i];
    const err = validateImageFile(file);
    if (err) {
      firstError ??= err;
      continue;
    }
    try {
      const draft = await compressFileToDraft(file);
      state.uploadDrafts.push(draft);
    } catch {
      firstError ??= `No se pudo procesar "${file.name}".`;
    }
    if ((i + 1) % 8 === 0 && state.activeDrawer === 'upload') {
      state.uploadError = firstError;
      renderOverlays();
    }
  }

  state.uploadError = firstError;
  if (state.activeDrawer === 'upload') renderOverlays();
}

async function saveDraftsToArchive(): Promise<void> {
  if (state.uploadDrafts.length === 0) {
    state.uploadError = 'Selecciona al menos una imagen para añadir al lookbook.';
    renderOverlays();
    return;
  }

  const remaining = getRemainingSlots(uploadedLooks.length);
  const draftsToSave = state.uploadDrafts.slice(0, remaining);
  if (draftsToSave.length === 0) {
    state.uploadError = `Límite alcanzado (${formatPhotoCount(MAX_ARCHIVE_PHOTOS)} fotos).`;
    renderOverlays();
    return;
  }

  state.uploadError = null;
  state.uploadProgress = { current: 0, total: draftsToSave.length };
  renderOverlays();

  const savedItems: LookbookItem[] = [];
  const baseCount = state.items.length;
  const chunkSize = 10;

  try {
    void requestPersistentStorage();

    for (let i = 0; i < draftsToSave.length; i += chunkSize) {
      const slice = draftsToSave.slice(i, i + chunkSize);
      const payloads: SavePhotoPayload[] = slice.map((draft, offset) => {
        const index = i + offset;
        const title = state.uploadTitle.trim()
          ? draftsToSave.length > 1
            ? `${state.uploadTitle.trim()} ${index + 1}`
            : state.uploadTitle.trim()
          : draft.name;
        const summary = state.uploadSummary.trim() || 'Fotografía añadida al archivo personal sin precio.';
        const id = `upload-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`;
        const createdAt = new Date(Date.now() - index).toISOString();

        return {
          meta: {
            id,
            lookNumber: String(baseCount + index + 1).padStart(2, '0'),
            title,
            category: state.uploadCategory,
            categoryLabel: CATEGORY_LABELS[state.uploadCategory],
            summary,
            notes: ['Archivo propio en alta capacidad (IndexedDB)', 'Formato editorial sin precio'],
            lighting: 'Archivo personal · Los Patrones',
            alt: title,
            objectPosition: '50% 35%',
            aspect: draft.aspect,
            bytes: draft.bytes,
            isUploaded: true,
            createdAt,
            thumbBlob: draft.thumbBlob,
          },
          fullBlob: draft.fullBlob,
        };
      });

      await saveUploadedPhotosBatch(payloads);
      for (const payload of payloads) savedItems.push(createItemFromPayload(payload));

      state.uploadProgress = {
        current: Math.min(draftsToSave.length, i + slice.length),
        total: draftsToSave.length,
      };
      renderOverlays();
    }

    revokeDraftUrls(state.uploadDrafts);
    uploadedLooks = [...savedItems, ...uploadedLooks];
    state.items = mergeLookbookItems(uploadedLooks, LOOKBOOK_ITEMS);
    state.category = 'todo';
    state.visibleLimit = Math.max(LOOKBOOK_PAGE_SIZE, Math.min(state.visibleLimit, state.items.length));
    state.uploadDrafts = [];
    state.uploadTitle = '';
    state.uploadSummary = '';
    state.uploadError = null;
    state.uploadProgress = null;
    state.confirmClearOpen = false;
    closeOverlays();
    updateLookbookAndArchive();
    void refreshStorageUsage();
    scrollToId('lookbook');
    showToast(
      savedItems.length === 1
        ? 'Foto guardada en el archivo ampliado.'
        : `${formatPhotoCount(savedItems.length)} fotos guardadas en el archivo ampliado.`
    );
  } catch {
    state.uploadProgress = null;
    state.uploadError = 'No hay espacio libre suficiente en el dispositivo para guardar más fotos.';
    renderOverlays();
  }
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const stopInside = target.closest('[data-stop-propagation]');
  const actionEl = target.closest<HTMLElement>('[data-action]');
  if (!actionEl) return;

  const action = actionEl.dataset.action;
  if (action === 'close-overlays' && stopInside && actionEl.classList.contains('overlay')) {
    return;
  }

  switch (action) {
    case 'go-top':
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'scroll-to': {
      event.preventDefault();
      const targetId = actionEl.dataset.target;
      if (actionEl.dataset.closeDrawer === 'true') closeOverlays();
      if (targetId) scrollToId(targetId);
      break;
    }
    case 'select-category': {
      const cat = actionEl.dataset.category as LookbookCategory | undefined;
      if (!cat) return;
      state.category = cat;
      state.visibleLimit = LOOKBOOK_PAGE_SIZE;
      updateLookbookAndArchive();
      const activeTab = document.querySelector<HTMLElement>('.filter-tab.is-active');
      if (activeTab && window.innerWidth < 768) {
        activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
      break;
    }
    case 'load-more':
      state.visibleLimit += LOOKBOOK_PAGE_SIZE;
      updateLookbookAndArchive();
      break;
    case 'load-all': {
      const filtered = filterLookbook(state.items, state.category);
      state.visibleLimit = filtered.length;
      updateLookbookAndArchive();
      break;
    }
    case 'open-look': {
      const lookId = actionEl.dataset.lookId;
      if (lookId) openLook(lookId, actionEl);
      break;
    }
    case 'step-look': {
      const delta = Number(actionEl.dataset.delta ?? '0');
      if (delta) stepActiveLook(delta);
      break;
    }
    case 'open-upload':
      if (state.category !== 'todo') {
        state.uploadCategory = state.category;
      }
      openDrawer('upload', actionEl);
      break;
    case 'open-share':
      openDrawer('share', actionEl, actionEl.dataset.lookId ?? null);
      break;
    case 'copy-share-link': {
      const { payload } = getCurrentShareContext();
      void copyTextSafe(payload.url).then((ok) => {
        showToast(ok ? 'Enlace copiado.' : 'No se pudo copiar el enlace.');
      });
      break;
    }
    case 'copy-share-caption': {
      const { payload } = getCurrentShareContext();
      void copyTextSafe(buildShareCaption(payload)).then((ok) => {
        showToast(ok ? 'Texto y enlace copiados.' : 'No se pudo copiar el texto.');
      });
      break;
    }
    case 'native-share':
      void triggerNativeShare();
      break;
    case 'download-share-image':
      void triggerShareDownload();
      break;
    case 'install-pwa':
      void triggerInstallPrompt();
      break;
    case 'open-mobile-nav':
      openDrawer('mobile-nav', actionEl);
      break;
    case 'remove-draft': {
      const draftId = actionEl.dataset.draftId;
      const removed = state.uploadDrafts.find((d) => d.id === draftId);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      state.uploadDrafts = state.uploadDrafts.filter((d) => d.id !== draftId);
      renderOverlays();
      break;
    }
    case 'clear-drafts':
      revokeDraftUrls(state.uploadDrafts);
      state.uploadDrafts = [];
      state.uploadError = null;
      renderOverlays();
      break;
    case 'delete-look': {
      const lookId = actionEl.dataset.lookId;
      if (!lookId) return;
      void deleteUploadedPhoto(lookId).then(() => {
        uploadedLooks = removeLookById(uploadedLooks, lookId);
        state.items = mergeLookbookItems(uploadedLooks, LOOKBOOK_ITEMS);
        if (state.activeLookId === lookId) closeOverlays();
        updateLookbookAndArchive();
        void refreshStorageUsage();
        showToast('Foto eliminada del archivo.');
      });
      break;
    }
    case 'ask-clear-archive':
      state.confirmClearOpen = true;
      updateLookbookAndArchive();
      break;
    case 'cancel-clear-archive':
      state.confirmClearOpen = false;
      updateLookbookAndArchive();
      break;
    case 'confirm-clear-archive':
      void clearAllUploadedPhotos().then(() => {
        uploadedLooks = [];
        state.items = [...LOOKBOOK_ITEMS];
        state.category = 'todo';
        state.visibleLimit = LOOKBOOK_PAGE_SIZE;
        state.confirmClearOpen = false;
        updateLookbookAndArchive();
        void refreshStorageUsage();
        showToast('Archivo propio vaciado.');
      });
      break;
    case 'close-overlays':
      closeOverlays();
      break;
    default:
      break;
  }
});

document.addEventListener('input', (event) => {
  const target = event.target as HTMLElement | null;
  if (!(target instanceof HTMLInputElement)) return;
  if (target.id === 'upload-title-input') state.uploadTitle = target.value;
  if (target.id === 'upload-summary-input') state.uploadSummary = target.value;
});

document.addEventListener('change', (event) => {
  const target = event.target as HTMLElement | null;
  if (target instanceof HTMLSelectElement && target.id === 'upload-category-select') {
    state.uploadCategory = target.value as Exclude<LookbookCategory, 'todo'>;
    return;
  }
  if (target instanceof HTMLInputElement && target.id === 'lookbook-file-input' && target.files) {
    void handleFiles(target.files);
    target.value = '';
  }
});

document.addEventListener('dragover', (event) => {
  const zone = (event.target as HTMLElement | null)?.closest('.upload-dropzone');
  if (zone) {
    event.preventDefault();
    zone.classList.add('is-dragover');
  }
});

document.addEventListener('dragleave', (event) => {
  const zone = (event.target as HTMLElement | null)?.closest('.upload-dropzone');
  if (zone && !zone.contains(event.relatedTarget as Node | null)) {
    zone.classList.remove('is-dragover');
  }
});

document.addEventListener('drop', (event) => {
  const zone = (event.target as HTMLElement | null)?.closest('.upload-dropzone');
  if (!zone) return;
  event.preventDefault();
  zone.classList.remove('is-dragover');
  if (event.dataTransfer?.files?.length) void handleFiles(event.dataTransfer.files);
});

document.addEventListener('submit', (event) => {
  const form = event.target as HTMLFormElement | null;
  if (!form || form.dataset.action !== 'upload-submit') return;
  event.preventDefault();
  void saveDraftsToArchive();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeOverlays();
  else if (state.activeLookId && event.key === 'ArrowRight') stepActiveLook(1);
  else if (state.activeLookId && event.key === 'ArrowLeft') stepActiveLook(-1);
});

document.addEventListener(
  'touchstart',
  (event) => {
    if (!state.activeLookId || event.touches.length !== 1) {
      swipeActive = false;
      return;
    }
    const target = event.target as HTMLElement | null;
    if (!target?.closest('.lightbox-media')) {
      swipeActive = false;
      return;
    }
    swipeActive = true;
    swipeStartX = event.touches[0].clientX;
    swipeStartY = event.touches[0].clientY;
  },
  { passive: true }
);

document.addEventListener(
  'touchend',
  (event) => {
    if (!swipeActive || !state.activeLookId || event.changedTouches.length !== 1) {
      swipeActive = false;
      return;
    }
    swipeActive = false;
    const dx = event.changedTouches[0].clientX - swipeStartX;
    const dy = event.changedTouches[0].clientY - swipeStartY;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepActiveLook(dx < 0 ? 1 : -1);
    }
  },
  { passive: true }
);

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event as BeforeInstallPromptEvent;
  state.installPromptReady = true;
  if (state.activeDrawer === 'share') renderOverlays();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  state.installPromptReady = false;
  state.isStandalone = true;
  if (state.activeDrawer === 'share') renderOverlays();
});

window.addEventListener('online', () => {
  state.isOffline = false;
  updateOfflineBanner();
});

window.addEventListener('offline', () => {
  state.isOffline = true;
  updateOfflineBanner();
});

registerServiceWorker();

async function bootstrap(): Promise<void> {
  renderPage();
  uploadedLooks = await loadLookbookUploads();
  state.items = mergeLookbookItems(uploadedLooks, LOOKBOOK_ITEMS);
  state.storageUsage = await estimateStorageUsage(uploadedLooks);
  updateLookbookAndArchive();

  const hash = window.location.hash;
  if (hash.startsWith('#look-')) {
    const id = decodeURIComponent(hash.slice('#look-'.length));
    if (state.items.some((item) => item.id === id)) {
      openLook(id);
    }
  }
}

void bootstrap();
