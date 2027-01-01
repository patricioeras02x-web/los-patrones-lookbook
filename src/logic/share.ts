export type ShareNetworkId =
  | 'whatsapp'
  | 'facebook'
  | 'x'
  | 'telegram'
  | 'linkedin'
  | 'pinterest'
  | 'reddit'
  | 'threads'
  | 'bluesky'
  | 'tumblr'
  | 'vk'
  | 'email';

export interface ShareNetwork {
  id: ShareNetworkId;
  label: string;
  href: string;
  external: boolean;
}

export interface SharePayload {
  title: string;
  text: string;
  url: string;
  mediaUrl?: string;
}

export const PUBLIC_LOOKBOOK_URL =
  'https://ais-pre-rk3w3h3u5copuhgllkea43-779337746507.europe-west3.run.app';

export function resolveShareUrl(currentHref?: string, hostname?: string): string {
  if (!currentHref) return PUBLIC_LOOKBOOK_URL;
  try {
    const parsed = new URL(currentHref);
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1'
    ) {
      return PUBLIC_LOOKBOOK_URL;
    }
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return PUBLIC_LOOKBOOK_URL;
  }
}

export function buildLookSharePayload(
  look: { id: string; lookNumber: string; title: string; summary: string; src: string },
  baseUrl: string
): SharePayload {
  const safeBase = baseUrl.replace(/#.*$/, '');
  const cleanMedia =
    look.src.startsWith('http://') || look.src.startsWith('https://')
      ? look.src
      : look.src.startsWith('./')
        ? `${safeBase.replace(/\/$/, '')}/${look.src.slice(2)}`
        : undefined;

  return {
    title: `Los Patrones — Look ${look.lookNumber}: ${look.title}`,
    text: `${look.title} · ${look.summary} — Lookbook Los Patrones`,
    url: `${safeBase}#look-${encodeURIComponent(look.id)}`,
    mediaUrl: cleanMedia,
  };
}

export function buildLookbookSharePayload(photoCount: number, baseUrl: string): SharePayload {
  const safeBase = baseUrl.replace(/#.*$/, '');
  return {
    title: 'Los Patrones — Lookbook 01',
    text: `Explora el lookbook de Los Patrones (${photoCount} láminas · archivo visual sin precios).`,
    url: safeBase,
  };
}

export function buildShareCaption(payload: SharePayload): string {
  return `${payload.text}\n${payload.url}`;
}

export function buildShareNetworks(payload: SharePayload): ShareNetwork[] {
  const u = encodeURIComponent(payload.url);
  const t = encodeURIComponent(payload.text);
  const title = encodeURIComponent(payload.title);
  const combined = encodeURIComponent(`${payload.text} ${payload.url}`);
  const media = payload.mediaUrl ? encodeURIComponent(payload.mediaUrl) : '';

  return [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: `https://wa.me/?text=${combined}`,
      external: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${t}`,
      external: true,
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      href: `https://twitter.com/intent/tweet?text=${t}&url=${u}`,
      external: true,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      href: `https://t.me/share/url?url=${u}&text=${t}`,
      external: true,
    },
    {
      id: 'threads',
      label: 'Threads',
      href: `https://www.threads.net/intent/post?text=${combined}`,
      external: true,
    },
    {
      id: 'bluesky',
      label: 'Bluesky',
      href: `https://bsky.app/intent/compose?text=${combined}`,
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      external: true,
    },
    {
      id: 'pinterest',
      label: 'Pinterest',
      href: media
        ? `https://pinterest.com/pin/create/button/?url=${u}&media=${media}&description=${t}`
        : `https://pinterest.com/pin/create/button/?url=${u}&description=${t}`,
      external: true,
    },
    {
      id: 'reddit',
      label: 'Reddit',
      href: `https://www.reddit.com/submit?url=${u}&title=${title}`,
      external: true,
    },
    {
      id: 'tumblr',
      label: 'Tumblr',
      href: `https://www.tumblr.com/widgets/share/tool?canonicalUrl=${u}&caption=${t}`,
      external: true,
    },
    {
      id: 'vk',
      label: 'VK',
      href: `https://vk.com/share.php?url=${u}&title=${title}`,
      external: true,
    },
    {
      id: 'email',
      label: 'Correo',
      href: `mailto:?subject=${title}&body=${encodeURIComponent(`${payload.text}\n\n${payload.url}`)}`,
      external: false,
    },
  ];
}
