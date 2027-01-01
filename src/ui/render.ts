import { EMBLEM_SRC, HERO_PHOTO_SRC, LOOKBOOK_CATEGORIES } from '../data/lookbook';
import {
  CATEGORY_LABELS,
  LOOKBOOK_PAGE_SIZE,
  MAX_ARCHIVE_PHOTOS,
  countLookbookByCategory,
  filterLookbook,
  formatBytes,
  formatPhotoCount,
  getRemainingSlots,
  paginateLookbook,
} from '../logic/lookbook';
import {
  buildLookSharePayload,
  buildLookbookSharePayload,
  buildShareNetworks,
  resolveShareUrl,
} from '../logic/share';
import type {
  LookbookCategory,
  LookbookItem,
  StorageUsage,
  UploadDraft,
  UploadProgress,
} from '../types';
import { icons } from './icons';

export interface AppState {
  items: LookbookItem[];
  category: LookbookCategory;
  visibleLimit: number;
  activeLookId: string | null;
  activeFullSrc: string | null;
  activeDrawer: 'none' | 'upload' | 'share' | 'mobile-nav';
  shareLookId: string | null;
  uploadDrafts: UploadDraft[];
  uploadTitle: string;
  uploadCategory: Exclude<LookbookCategory, 'todo'>;
  uploadSummary: string;
  uploadError: string | null;
  uploadProgress: UploadProgress | null;
  confirmClearOpen: boolean;
  storageUsage: StorageUsage;
  installPromptReady: boolean;
  isStandalone: boolean;
  isOffline: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderEmblem(sizeClass: string, altText = 'Emblema graffiti Los Patrones sobre muro de ladrillo blanco'): string {
  return `
    <div class="lp-emblem ${sizeClass}">
      <img
        src="${EMBLEM_SRC}"
        alt="${escapeHtml(altText)}"
        referrerpolicy="no-referrer"
        loading="eager"
        data-fallback-img
      />
      <span class="img-fallback img-fallback--emblem" aria-hidden="true">LP</span>
    </div>
  `;
}

export function renderOfflineBanner(state: AppState): string {
  if (!state.isOffline) return '';
  return `<div class="offline-banner" role="status" aria-live="polite">Sin conexión · Mostrando la versión guardada en este dispositivo</div>`;
}

export function renderHeader(): string {
  return `
    <header class="site-header" id="site-header">
      <div class="header-inner">
        <a href="#inicio" class="brand-wordmark" data-action="go-top">Los Patrones</a>

        <nav class="header-nav" aria-label="Navegación principal">
          <a href="#lookbook" class="nav-link" data-action="scroll-to" data-target="lookbook">Lookbook</a>
          <a href="#edicion" class="nav-link" data-action="scroll-to" data-target="edicion">Edición</a>
          <a href="#archivo" class="nav-link" data-action="scroll-to" data-target="archivo">Archivo</a>
          <a href="#contacto" class="nav-link" data-action="scroll-to" data-target="contacto">Contacto</a>
        </nav>

        <div class="header-actions">
          <button
            type="button"
            class="mobile-menu-btn"
            data-action="open-mobile-nav"
            aria-label="Abrir menú"
          >${icons.menu}</button>
          <button
            type="button"
            class="btn btn-outline-dark btn-header"
            data-action="open-share"
            aria-label="Compartir lookbook"
            title="Compartir"
          >
            ${icons.share}
            <span>Compartir</span>
          </button>
          <button
            type="button"
            class="btn btn-primary btn-header"
            data-action="open-upload"
            aria-label="Subir foto"
            title="Subir foto"
          >
            ${icons.upload}
            <span>Subir foto</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function renderHero(state: AppState): string {
  const totalLooks = String(state.items.length).padStart(2, '0');
  return `
    <section class="hero" id="inicio" aria-labelledby="hero-title">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="hero-emblem-row">
            ${renderEmblem('lp-emblem--hero')}
            <p class="hero-kicker">Edición 01 · Archivo monocromo</p>
          </div>
          <h1 id="hero-title" class="hero-title">Streetwear en blanco y negro sobre ladrillo crudo</h1>
          <p class="hero-lead">
            Lookbook visual de Los Patrones. Contraste directo de flash, volúmenes amplios y fotografía urbana sin precios ni adornos.
          </p>
          <div class="hero-actions">
            <a href="#lookbook" class="btn btn-primary" data-action="scroll-to" data-target="lookbook">
              <span>Ver lookbook</span>
              ${icons.arrowDown}
            </a>
            <button type="button" class="text-link" data-action="open-upload">Añadir fotografía</button>
          </div>
        </div>

        <div class="hero-media">
          <div class="hero-frame">
            <img
              src="${HERO_PHOTO_SRC}"
              alt="Modelo con plumífero negro mate amplio, pantalón cargo carbón y gorro de punto frente a un muro de ladrillo blanco."
              referrerpolicy="no-referrer"
              loading="eager"
              style="object-position: 50% 18%"
              data-fallback-img
            />
            <div class="img-fallback" aria-hidden="true">Los Patrones · Look 01</div>
          </div>
        </div>
      </div>

      <dl class="hero-strip" aria-label="Resumen de edición">
        <div class="hero-strip-item">
          <dt>Fotografías</dt>
          <dd class="mono-num">${totalLooks}</dd>
        </div>
        <div class="hero-strip-item">
          <dt>Estética</dt>
          <dd>Blanco y negro 35 mm</dd>
        </div>
        <div class="hero-strip-item">
          <dt>Escenario</dt>
          <dd>Ladrillo blanco y hormigón</dd>
        </div>
        <div class="hero-strip-item">
          <dt>Formato</dt>
          <dd>Archivo sin precios</dd>
        </div>
      </dl>
    </section>
  `;
}

export function renderMarqueeDivider(): string {
  const phrase = 'Los Patrones · Lookbook 01 · Streetwear monocromo · Ladrillo blanco y hormigón · Archivo visual sin precios';
  return `
    <div class="marquee-divider" aria-hidden="true">
      <div class="marquee-track">
        <span>${phrase}</span>
        <span>·</span>
        <span>${phrase}</span>
        <span>·</span>
        <span>${phrase}</span>
        <span>·</span>
        <span>${phrase}</span>
      </div>
    </div>
  `;
}

export function renderLookbookSection(state: AppState): string {
  const counts = countLookbookByCategory(state.items);
  const filtered = filterLookbook(state.items, state.category);
  const { visible, remaining, hasMore } = paginateLookbook(filtered, state.visibleLimit);
  const nextStep = Math.min(LOOKBOOK_PAGE_SIZE, remaining);

  return `
    <section class="lookbook-section" id="lookbook" aria-labelledby="lookbook-title">
      <div class="section-head">
        <div>
          <p class="eyebrow">Colección visual · Temporada 01</p>
          <h2 id="lookbook-title" class="section-title">Láminas del lookbook</h2>
        </div>
        <div class="lookbook-controls">
          <div class="filter-tabs" role="tablist" aria-label="Filtrar looks por categoría">
            ${LOOKBOOK_CATEGORIES.map(
              (cat) => `
              <button
                type="button"
                role="tab"
                aria-selected="${state.category === cat.id ? 'true' : 'false'}"
                class="filter-tab ${state.category === cat.id ? 'is-active' : ''}"
                data-action="select-category"
                data-category="${cat.id}"
              >
                <span>${escapeHtml(cat.label)}</span>
                <span class="tab-count mono-num">${counts[cat.id]}</span>
              </button>`
            ).join('')}
          </div>
          <p class="result-count mono-num" aria-live="polite">${String(filtered.length).padStart(2, '0')} looks</p>
        </div>
      </div>

      ${
        visible.length === 0
          ? `
        <div class="empty-state">
          <p class="empty-title">No hay fotos en esta categoría.</p>
          <p class="empty-desc">Cambia el filtro o sube una nueva imagen sin precio al archivo.</p>
          <button type="button" class="btn btn-primary" data-action="open-upload">Subir foto</button>
        </div>`
          : `
        <div class="bento-grid ${state.category === 'calzado' ? 'bento-grid--calzado' : state.category === 'bufandas' ? 'bento-grid--bufandas' : state.category === 'bolsos' ? 'bento-grid--bolsos' : ''}" data-testid="lookbook-grid">
          ${visible
            .map((item, idx) => {
              const isHeroTile = state.category === 'todo' && idx === 0 && !item.isUploaded;
              const isWide = !isHeroTile && item.aspect === 'landscape';
              return `
            <figure
              class="look-card ${isHeroTile ? 'look-card--feature' : ''} ${isWide ? 'look-card--wide' : ''}"
              data-look-id="${escapeHtml(item.id)}"
            >
              <div class="look-media-wrap">
                <button
                  type="button"
                  class="look-media-btn"
                  data-action="open-look"
                  data-look-id="${escapeHtml(item.id)}"
                  aria-label="Abrir Look ${escapeHtml(item.lookNumber)}: ${escapeHtml(item.title)}"
                >
                  <img
                    src="${escapeHtml(item.thumbSrc ?? item.src)}"
                    alt="${escapeHtml(item.alt)}"
                    referrerpolicy="no-referrer"
                    loading="${idx < 2 ? 'eager' : 'lazy'}"
                    style="object-position:${escapeHtml(item.objectPosition ?? '50% 40%')}"
                    data-fallback-img
                  />
                  <span class="img-fallback" aria-hidden="true">${escapeHtml(item.title)}</span>
                </button>
                ${
                  item.isUploaded
                    ? `
                  <button
                    type="button"
                    class="look-delete-btn"
                    data-action="delete-look"
                    data-look-id="${escapeHtml(item.id)}"
                    aria-label="Eliminar foto ${escapeHtml(item.title)}"
                    title="Eliminar foto"
                  >${icons.trash}</button>`
                    : ''
                }
              </div>
              <figcaption class="look-caption">
                <div class="look-meta">
                  <span class="mono-num">Look ${escapeHtml(item.lookNumber)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(item.categoryLabel)}</span>
                  ${item.isUploaded ? '<span aria-hidden="true">·</span><span>Archivo propio</span>' : ''}
                </div>
                <h3 class="look-title">
                  <button
                    type="button"
                    class="look-title-btn"
                    data-action="open-look"
                    data-look-id="${escapeHtml(item.id)}"
                  >${escapeHtml(item.title)}</button>
                </h3>
                <p class="look-summary">${escapeHtml(item.summary)}</p>
              </figcaption>
            </figure>`;
            })
            .join('')}
        </div>
        ${
          hasMore
            ? `
          <div class="load-more-row">
            <p class="load-more-meta mono-num">Mostrando ${formatPhotoCount(visible.length)} de ${formatPhotoCount(filtered.length)} láminas</p>
            <div class="load-more-actions">
              <button type="button" class="btn btn-outline-dark" data-action="load-more">
                Cargar ${formatPhotoCount(nextStep)} más
              </button>
              ${
                remaining <= 160
                  ? `<button type="button" class="text-link" data-action="load-all">Ver todas</button>`
                  : ''
              }
            </div>
          </div>`
            : ''
        }`
      }
    </section>
  `;
}

export function renderEditionBand(): string {
  return `
    <section class="brick-section" id="edicion" aria-labelledby="edition-title">
      <div class="brick-inner">
        <div class="brick-brand-col">
          ${renderEmblem('lp-emblem--large', 'Emblema principal Los Patrones')}
        </div>

        <div class="brick-copy-col">
          <p class="eyebrow eyebrow--on-light">Dirección visual · Los Patrones</p>
          <h2 id="edition-title" class="section-title section-title--on-light">Estética directa del muro al armario</h2>
          <p class="brick-lead">
            Cada toma parte de la identidad gráfica del sello: tipografía de aerosol negro, textura de ladrillo pintado en blanco y sombras limpias de contraste duro.
          </p>

          <dl class="pillar-list">
            <div class="pillar-row">
              <dt>01. Contraste puro</dt>
              <dd>Monocromo de negros profundos y blancos tiza sin saturación artificial.</dd>
            </div>
            <div class="pillar-row">
              <dt>02. Luz sin filtros</dt>
              <dd>Flash frontal directo y sol diagonal sobre hormigón y ladrillo rugoso.</dd>
            </div>
            <div class="pillar-row">
              <dt>03. Archivo vivo</dt>
              <dd>Espacio abierto para incorporar nuevas sesiones y referencias sin precios.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  `;
}

export function renderArchiveSection(state: AppState): string {
  const { count, maxPhotos, usedBytes, quotaBytes } = state.storageUsage;
  const pct = Math.min(100, Math.round((count / Math.max(1, maxPhotos)) * 1000) / 10);
  const quotaText = quotaBytes ? ` de ${formatBytes(quotaBytes)}` : '';
  return `
    <section class="archive-section" id="archivo" aria-labelledby="archive-title">
      <div class="archive-card">
        <div class="archive-copy">
          <p class="eyebrow">Archivo de alta capacidad · Hasta ${formatPhotoCount(maxPhotos)} fotos</p>
          <h2 id="archive-title" class="section-title">Añade tus propias fotos al lookbook</h2>
          <p class="archive-desc">
            Almacenamiento local ampliado con miniaturas rápidas y alta resolución bajo demanda en tu navegador (IndexedDB), pensado para gestionar hasta ${formatPhotoCount(maxPhotos)} fotos sin precios.
          </p>
          <div class="capacity-block" aria-label="Uso de almacenamiento local">
            <div class="capacity-meta mono-num">
              <span>${formatPhotoCount(count)} / ${formatPhotoCount(maxPhotos)} fotos</span>
              <span>${formatBytes(usedBytes)}${quotaText}</span>
            </div>
            <div class="capacity-track" role="progressbar" aria-valuenow="${count}" aria-valuemin="0" aria-valuemax="${maxPhotos}">
              <div class="capacity-fill" style="width:${pct}%"></div>
            </div>
          </div>
        </div>
        <div class="archive-actions">
          <button type="button" class="btn btn-primary" data-action="open-upload">
            ${icons.upload}
            <span>Subir fotos</span>
          </button>
          ${
            count > 0
              ? state.confirmClearOpen
                ? `
                  <div class="clear-confirm-row">
                    <button type="button" class="btn btn-danger" data-action="confirm-clear-archive">Confirmar vaciado</button>
                    <button type="button" class="text-link" data-action="cancel-clear-archive">Cancelar</button>
                  </div>`
                : `<button type="button" class="text-link" data-action="ask-clear-archive">Vaciar archivo propio</button>`
              : ''
          }
        </div>
      </div>
    </section>
  `;
}

export function renderFooter(): string {
  return `
    <footer class="site-footer" id="contacto">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-wordmark">Los Patrones</span>
          <p class="footer-note">Lookbook 01 · Fotografía urbana en blanco y negro.</p>
        </div>
        <div class="footer-links">
          <a href="#lookbook" class="footer-link" data-action="scroll-to" data-target="lookbook">Lookbook</a>
          <a href="#edicion" class="footer-link" data-action="scroll-to" data-target="edicion">Edición</a>
          <a href="#archivo" class="footer-link" data-action="scroll-to" data-target="archivo">Archivo</a>
          <button type="button" class="footer-link" data-action="open-share">Compartir</button>
          <button type="button" class="footer-link" data-action="open-upload">Subir foto</button>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Los Patrones</span>
        <span>Archivo visual sin precios</span>
      </div>
    </footer>
  `;
}

export function renderLightbox(state: AppState): string {
  if (!state.activeLookId) return '';
  const visible = filterLookbook(state.items, state.category);
  const pool = visible.some((item) => item.id === state.activeLookId) ? visible : state.items;
  const idx = pool.findIndex((item) => item.id === state.activeLookId);
  if (idx === -1) return '';
  const item = pool[idx];

  return `
    <div class="overlay" data-action="close-overlays">
      <div
        class="lightbox-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        data-stop-propagation
      >
        <button
          type="button"
          class="dialog-close"
          data-action="close-overlays"
          aria-label="Cerrar lámina"
        >${icons.close}</button>

        <div class="lightbox-layout">
          <div class="lightbox-media">
            <img
              src="${escapeHtml(state.activeFullSrc ?? item.src)}"
              alt="${escapeHtml(item.alt)}"
              referrerpolicy="no-referrer"
              style="object-position:${escapeHtml(item.objectPosition ?? '50% 45%')}"
              data-fallback-img
              data-lightbox-img
            />
            <span class="img-fallback" aria-hidden="true">${escapeHtml(item.title)}</span>
            ${
              pool.length > 1
                ? `
              <button
                type="button"
                class="lightbox-nav lightbox-nav--prev"
                data-action="step-look"
                data-delta="-1"
                aria-label="Lámina anterior"
              >${icons.chevronLeft}</button>
              <button
                type="button"
                class="lightbox-nav lightbox-nav--next"
                data-action="step-look"
                data-delta="1"
                aria-label="Lámina siguiente"
              >${icons.chevronRight}</button>`
                : ''
            }
          </div>

          <div class="lightbox-details">
            <p class="look-meta">
              <span class="mono-num">Look ${escapeHtml(item.lookNumber)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(item.categoryLabel)}</span>
              <span aria-hidden="true">·</span>
              <span class="mono-num">${idx + 1} / ${pool.length}</span>
            </p>
            <h2 id="lightbox-title" class="lightbox-title">${escapeHtml(item.title)}</h2>
            <p class="lightbox-summary">${escapeHtml(item.summary)}</p>

            <div class="lightbox-notes">
              <h3 class="notes-heading">Detalles de estilismo</h3>
              <ul>
                ${item.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
              </ul>
            </div>

            <p class="lightbox-light">${escapeHtml(item.lighting)}</p>

            <div class="lightbox-actions">
              <button
                type="button"
                class="btn btn-outline-dark"
                data-action="open-share"
                data-look-id="${escapeHtml(item.id)}"
              >
                ${icons.share}
                <span>Compartir</span>
              </button>
              ${
                item.isUploaded
                  ? `
                <button
                  type="button"
                  class="btn btn-outline-dark"
                  data-action="delete-look"
                  data-look-id="${escapeHtml(item.id)}"
                >
                  ${icons.trash}
                  <span>Eliminar</span>
                </button>`
                  : ''
              }
              <button type="button" class="btn btn-primary" data-action="close-overlays">Cerrar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderUploadDrawer(state: AppState): string {
  if (state.activeDrawer !== 'upload') return '';
  const cats = Object.entries(CATEGORY_LABELS) as Array<[Exclude<LookbookCategory, 'todo'>, string]>;
  const { count, maxPhotos, usedBytes } = state.storageUsage;
  const remaining = getRemainingSlots(count, maxPhotos);
  const pct = Math.min(100, Math.round((count / Math.max(1, maxPhotos)) * 1000) / 10);
  const shownDrafts = state.uploadDrafts.slice(0, 9);
  const hiddenDraftCount = Math.max(0, state.uploadDrafts.length - shownDrafts.length);
  const isSaving = state.uploadProgress !== null;
  const savePct = isSaving
    ? Math.round((state.uploadProgress!.current / Math.max(1, state.uploadProgress!.total)) * 100)
    : 0;

  return `
    <div class="overlay overlay--drawer" data-action="close-overlays">
      <aside
        class="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-title"
        data-stop-propagation
      >
        <div class="drawer-head">
          <h2 id="upload-title" class="drawer-title">Subir fotos</h2>
          <button
            type="button"
            class="icon-close"
            data-action="close-overlays"
            aria-label="Cerrar panel de subida"
            ${isSaving ? 'disabled' : ''}
          >${icons.close}</button>
        </div>

        <form class="upload-form" data-action="upload-submit" novalidate>
          <div class="upload-capacity">
            <div class="capacity-meta mono-num">
              <span>${formatPhotoCount(count)} / ${formatPhotoCount(MAX_ARCHIVE_PHOTOS)} fotos</span>
              <span>${formatBytes(usedBytes)}</span>
            </div>
            <div class="capacity-track">
              <div class="capacity-fill" style="width:${pct}%"></div>
            </div>
            <p class="capacity-note">Almacenamiento local ampliado (IndexedDB) · ${formatPhotoCount(remaining)} espacios libres. Se optimizan en miniatura y alta resolución.</p>
          </div>

          <label class="upload-dropzone" for="lookbook-file-input">
            ${icons.upload}
            <span class="dropzone-title">Selecciona o arrastra tus fotos</span>
            <span class="dropzone-hint">JPG, PNG o WebP · Admite lotes grandes</span>
            <input
              id="lookbook-file-input"
              type="file"
              accept="image/*"
              multiple
              class="sr-only"
              ${isSaving ? 'disabled' : ''}
            />
          </label>

          ${
            state.uploadDrafts.length > 0
              ? `
            <div class="upload-preview-head mono-num">
              <span>${formatPhotoCount(state.uploadDrafts.length)} ${state.uploadDrafts.length === 1 ? 'foto lista' : 'fotos listas'}</span>
              ${!isSaving ? '<button type="button" class="text-link" data-action="clear-drafts">Quitar todas</button>' : ''}
            </div>
            <div class="upload-preview-grid">
              ${shownDrafts
                .map(
                  (draft) => `
                <div class="upload-preview-item">
                  <img src="${escapeHtml(draft.previewUrl)}" alt="${escapeHtml(draft.name)}" />
                  ${
                    !isSaving
                      ? `
                    <button
                      type="button"
                      class="upload-preview-remove"
                      data-action="remove-draft"
                      data-draft-id="${escapeHtml(draft.id)}"
                      aria-label="Quitar ${escapeHtml(draft.name)}"
                    >${icons.close}</button>`
                      : ''
                  }
                </div>`
                )
                .join('')}
              ${
                hiddenDraftCount > 0
                  ? `<div class="upload-preview-item draft-more-tile mono-num">+${formatPhotoCount(hiddenDraftCount)}</div>`
                  : ''
              }
            </div>`
              : ''
          }

          <div class="field-group">
            <label for="upload-title-input">Título base (opcional)</label>
            <input
              id="upload-title-input"
              type="text"
              placeholder="Ej. Sesión calle"
              value="${escapeHtml(state.uploadTitle)}"
              ${isSaving ? 'disabled' : ''}
            />
          </div>

          <div class="field-group">
            <label for="upload-category-select">Categoría</label>
            <select id="upload-category-select" ${isSaving ? 'disabled' : ''}>
              ${cats
                .map(
                  ([id, label]) =>
                    `<option value="${id}" ${state.uploadCategory === id ? 'selected' : ''}>${escapeHtml(label)}</option>`
                )
                .join('')}
            </select>
          </div>

          <div class="field-group">
            <label for="upload-summary-input">Nota editorial (opcional)</label>
            <input
              id="upload-summary-input"
              type="text"
              placeholder="Ej. Flash frontal, silueta oversize"
              value="${escapeHtml(state.uploadSummary)}"
              ${isSaving ? 'disabled' : ''}
            />
          </div>

          ${
            isSaving
              ? `
            <div class="upload-progress" role="status" aria-live="polite">
              <div class="capacity-meta mono-num">
                <span>Guardando fotos…</span>
                <span>${formatPhotoCount(state.uploadProgress!.current)} / ${formatPhotoCount(state.uploadProgress!.total)}</span>
              </div>
              <div class="capacity-track">
                <div class="capacity-fill" style="width:${savePct}%"></div>
              </div>
            </div>`
              : ''
          }

          ${state.uploadError ? `<p class="form-error" role="alert">${escapeHtml(state.uploadError)}</p>` : ''}

          <div class="drawer-actions">
            <button type="button" class="btn btn-outline-dark" data-action="close-overlays" ${isSaving ? 'disabled' : ''}>Cancelar</button>
            <button type="submit" class="btn btn-primary" ${isSaving ? 'disabled' : ''}>
              ${
                isSaving
                  ? 'Guardando…'
                  : state.uploadDrafts.length > 1
                    ? `Añadir ${formatPhotoCount(state.uploadDrafts.length)} fotos`
                    : 'Añadir al lookbook'
              }
            </button>
          </div>
        </form>
      </aside>
    </div>
  `;
}

export function renderShareDrawer(state: AppState): string {
  if (state.activeDrawer !== 'share') return '';
  const baseUrl =
    typeof window !== 'undefined'
      ? resolveShareUrl(window.location.href, window.location.hostname)
      : resolveShareUrl();
  const targetLook = state.shareLookId
    ? state.items.find((i) => i.id === state.shareLookId) ?? null
    : null;
  const payload = targetLook
    ? buildLookSharePayload(targetLook, baseUrl)
    : buildLookbookSharePayload(state.items.length, baseUrl);
  const networks = buildShareNetworks(payload);
  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  return `
    <div class="overlay overlay--drawer" data-action="close-overlays">
      <aside
        class="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-title"
        data-stop-propagation
      >
        <div class="drawer-head">
          <h2 id="share-title" class="drawer-title">Compartir</h2>
          <button
            type="button"
            class="icon-close"
            data-action="close-overlays"
            aria-label="Cerrar panel para compartir"
          >${icons.close}</button>
        </div>

        <div class="share-body">
          <div class="share-preview-card">
            <img
              src="${escapeHtml(targetLook ? (targetLook.thumbSrc ?? targetLook.src) : HERO_PHOTO_SRC)}"
              alt="${escapeHtml(targetLook ? targetLook.alt : 'Portada del lookbook Los Patrones')}"
              class="share-preview-thumb"
            />
            <div class="share-preview-copy">
              <p class="share-preview-kicker mono-num">${targetLook ? `Look ${escapeHtml(targetLook.lookNumber)}` : `${state.items.length} láminas`}</p>
              <p class="share-preview-title">${escapeHtml(targetLook ? targetLook.title : 'Los Patrones — Lookbook 01')}</p>
              <p class="share-preview-desc">${escapeHtml(targetLook ? targetLook.summary : 'Comparte el enlace o guarda la imagen para subirla a tus redes.')}</p>
            </div>
          </div>

          <div class="share-link-box">
            <label for="share-url-input" class="share-label">Enlace directo</label>
            <div class="share-link-row">
              <input
                id="share-url-input"
                type="text"
                readonly
                value="${escapeHtml(payload.url)}"
                aria-label="Enlace para compartir"
              />
              <button type="button" class="btn btn-primary btn-copy-link" data-action="copy-share-link">
                ${icons.copy}
                <span>Copiar</span>
              </button>
            </div>
          </div>

          <div class="share-quick-actions">
            ${
              canNativeShare
                ? `
              <button type="button" class="btn btn-outline-dark" data-action="native-share">
                ${icons.share}
                <span>Compartir desde el dispositivo</span>
              </button>`
                : ''
            }
            <button type="button" class="btn btn-outline-dark" data-action="copy-share-caption">
              ${icons.copy}
              <span>Copiar texto y enlace</span>
            </button>
            <button type="button" class="btn btn-outline-dark" data-action="download-share-image">
              ${icons.download}
              <span>${targetLook ? 'Descargar foto (Instagram / TikTok)' : 'Descargar portada'}</span>
            </button>
          </div>

          <div class="share-networks-block">
            <p class="share-label">Redes sociales y mensajería</p>
            <div class="share-network-grid">
              ${networks
                .map(
                  (net) => `
                <a
                  href="${escapeHtml(net.href)}"
                  class="share-network-link"
                  ${net.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
                  data-network="${escapeHtml(net.id)}"
                >
                  <span>${escapeHtml(net.label)}</span>
                  ${icons.arrowUpRight}
                </a>`
                )
                .join('')}
            </div>
            <p class="share-visual-note">
              Para <strong>Instagram</strong>, <strong>TikTok</strong> o <strong>Snapchat</strong>, usa «Descargar foto» o «Compartir desde el dispositivo» para publicar directo desde tu móvil.
            </p>
          </div>

          ${
            !state.isStandalone
              ? `
          <div class="share-install-box">
            <div class="share-install-head">
              ${icons.smartphone}
              <p class="share-label">Guardar como app (iOS / Android)</p>
            </div>
            ${
              state.installPromptReady
                ? `
              <button type="button" class="btn btn-primary" data-action="install-pwa">
                ${icons.download}
                <span>Instalar en este dispositivo</span>
              </button>`
                : ''
            }
            <ul class="share-install-steps">
              <li><strong>iPhone (Safari):</strong> toca <em>Compartir</em> y elige <em>Añadir a pantalla de inicio</em>.</li>
              <li><strong>Android (Chrome):</strong> toca el menú <em>⋮</em> y elige <em>Instalar app</em> o <em>Añadir a pantalla de inicio</em>.</li>
            </ul>
          </div>`
              : ''
          }
        </div>
      </aside>
    </div>
  `;
}

export function renderMobileNav(): string {
  return `
    <div class="overlay overlay--drawer" data-action="close-overlays">
      <nav class="drawer drawer--left" role="dialog" aria-modal="true" aria-label="Menú" data-stop-propagation>
        <div class="drawer-head">
          <span class="drawer-title">Los Patrones</span>
          <button type="button" class="icon-close" data-action="close-overlays" aria-label="Cerrar menú">${icons.close}</button>
        </div>
        <ul class="mobile-nav-list">
          <li><a href="#lookbook" class="mobile-nav-link" data-action="scroll-to" data-target="lookbook" data-close-drawer="true">Lookbook</a></li>
          <li><a href="#edicion" class="mobile-nav-link" data-action="scroll-to" data-target="edicion" data-close-drawer="true">Edición</a></li>
          <li><a href="#archivo" class="mobile-nav-link" data-action="scroll-to" data-target="archivo" data-close-drawer="true">Archivo</a></li>
          <li><a href="#contacto" class="mobile-nav-link" data-action="scroll-to" data-target="contacto" data-close-drawer="true">Contacto</a></li>
          <li><button type="button" class="mobile-nav-link" data-action="open-share">Compartir</button></li>
          <li><button type="button" class="mobile-nav-link" data-action="open-upload">Subir foto</button></li>
        </ul>
      </nav>
    </div>
  `;
}
