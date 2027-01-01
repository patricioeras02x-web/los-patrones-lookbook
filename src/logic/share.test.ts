import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PUBLIC_LOOKBOOK_URL,
  buildLookSharePayload,
  buildLookbookSharePayload,
  buildShareCaption,
  buildShareNetworks,
  resolveShareUrl,
} from './share';

test('resolveShareUrl falls back to public URL on localhost', () => {
  assert.equal(resolveShareUrl('http://localhost:3000/#lookbook', 'localhost'), PUBLIC_LOOKBOOK_URL);
  assert.equal(
    resolveShareUrl('https://example.com/lookbook#inicio', 'example.com'),
    'https://example.com/lookbook'
  );
  assert.equal(resolveShareUrl(undefined), PUBLIC_LOOKBOOK_URL);
});

test('buildLookbookSharePayload and buildLookSharePayload generate clean links without prices', () => {
  const full = buildLookbookSharePayload(12, PUBLIC_LOOKBOOK_URL);
  assert.equal(full.url, PUBLIC_LOOKBOOK_URL);
  assert.ok(full.text.includes('12'));
  assert.ok(!full.text.includes('€') && !full.text.includes('$'));

  const look = buildLookSharePayload(
    {
      id: 'look-01',
      lookNumber: '01',
      title: 'Volumen mate',
      summary: 'Plumífero negro sobre ladrillo blanco.',
      src: './src/assets/images/lp_hero_puffer.jpg',
    },
    PUBLIC_LOOKBOOK_URL
  );
  assert.equal(look.url, `${PUBLIC_LOOKBOOK_URL}#look-look-01`);
  assert.equal(look.mediaUrl, `${PUBLIC_LOOKBOOK_URL}/src/assets/images/lp_hero_puffer.jpg`);
  assert.ok(buildShareCaption(look).includes(look.url));
});

test('buildShareNetworks produces 12 valid encoded social share URLs', () => {
  const payload = buildLookSharePayload(
    {
      id: 'look-02',
      lookNumber: '02',
      title: 'Contraste negro y tiza',
      summary: 'Parka técnica & plumífero blanco.',
      src: 'blob:http://localhost/123',
    },
    PUBLIC_LOOKBOOK_URL
  );
  const networks = buildShareNetworks(payload);
  assert.equal(networks.length, 12);

  const ids = new Set(networks.map((n) => n.id));
  for (const expected of [
    'whatsapp',
    'facebook',
    'x',
    'telegram',
    'threads',
    'bluesky',
    'linkedin',
    'pinterest',
    'reddit',
    'tumblr',
    'vk',
    'email',
  ]) {
    assert.ok(ids.has(expected as typeof networks[number]['id']));
  }

  for (const net of networks) {
    if (net.id === 'email') {
      assert.ok(net.href.startsWith('mailto:?'));
    } else {
      assert.ok(net.href.startsWith('https://'));
      assert.ok(!net.href.includes('blob:'));
    }
  }
});
