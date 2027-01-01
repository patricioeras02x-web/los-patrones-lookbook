import assert from 'node:assert/strict';
import test from 'node:test';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import {
  LOOKBOOK_PAGE_SIZE,
  MAX_ARCHIVE_PHOTOS,
  cleanTitleFromFilename,
  computeStoredBytes,
  countLookbookByCategory,
  createUploadedLook,
  filterLookbook,
  formatBytes,
  getRemainingSlots,
  mergeLookbookItems,
  paginateLookbook,
  removeLookById,
  stepLookIndex,
  validateImageFile,
} from './lookbook';

test('LOOKBOOK_ITEMS contains 543 unique plates without prices', () => {
  assert.equal(LOOKBOOK_ITEMS.length, 543);
  const ids = new Set<string>();
  const srcs = new Set<string>();
  for (const item of LOOKBOOK_ITEMS) {
    assert.ok(item.id.length > 0);
    assert.equal(ids.has(item.id), false, `Duplicate id: ${item.id}`);
    assert.equal(srcs.has(item.src), false, `Duplicate src: ${item.src}`);
    ids.add(item.id);
    srcs.add(item.src);
    assert.ok(
      item.src.startsWith('./src/assets/images/') || item.src.startsWith('./assets/aistudio/')
    );
    assert.equal('price' in item, false);
    assert.ok(!item.summary.includes('€') && !item.summary.includes('$'));
  }
  const nums = LOOKBOOK_ITEMS.map((item) => Number(item.lookNumber));
  assert.deepEqual(nums, Array.from({ length: 543 }, (_, i) => i + 1));
});

test('filterLookbook and countLookbookByCategory tally categories cleanly', () => {
  const counts = countLookbookByCategory(LOOKBOOK_ITEMS);
  assert.equal(counts.todo, 543);
  assert.equal(counts.abrigos, 84);
  assert.equal(counts.conjuntos, 2);
  assert.equal(counts.calzado, 178);
  assert.equal(counts.bufandas, 101);
  assert.equal(counts.bolsos, 177);
  assert.equal(counts.accesorios, 1);
  assert.equal(filterLookbook(LOOKBOOK_ITEMS, 'todo').length, 543);
  assert.equal(filterLookbook(LOOKBOOK_ITEMS, 'abrigos').length, 84);
  assert.equal(filterLookbook(LOOKBOOK_ITEMS, 'calzado').length, 178);
  assert.equal(filterLookbook(LOOKBOOK_ITEMS, 'bufandas').length, 101);
  assert.equal(filterLookbook(LOOKBOOK_ITEMS, 'bolsos').length, 177);
});

test('paginateLookbook slices 2000-item archives cleanly', () => {
  const bigList = Array.from({ length: 2000 }, (_, i) => ({
    ...LOOKBOOK_ITEMS[0],
    id: `item-${i}`,
  }));
  const page1 = paginateLookbook(bigList, LOOKBOOK_PAGE_SIZE);
  assert.equal(page1.visible.length, LOOKBOOK_PAGE_SIZE);
  assert.equal(page1.remaining, 2000 - LOOKBOOK_PAGE_SIZE);
  assert.equal(page1.hasMore, true);

  const all = paginateLookbook(bigList, 2000);
  assert.equal(all.visible.length, 2000);
  assert.equal(all.remaining, 0);
  assert.equal(all.hasMore, false);
});

test('capacity helpers track 2000-photo limit and stored bytes', () => {
  assert.equal(MAX_ARCHIVE_PHOTOS, 2000);
  assert.equal(getRemainingSlots(0), 2000);
  assert.equal(getRemainingSlots(350), 1650);
  assert.equal(getRemainingSlots(2500), 0);

  const a = createUploadedLook('blob:a', 'Foto A', 'abrigos', 0, '', { bytes: 150000 });
  const b = createUploadedLook('blob:b', 'Foto B', 'calzado', 1, '', { bytes: 250000 });
  assert.equal(computeStoredBytes([a, b, ...LOOKBOOK_ITEMS]), 400000);
  assert.equal(formatBytes(0), '0 KB');
  assert.equal(formatBytes(5120), '5 KB');
  assert.equal(formatBytes(2.5 * 1024 * 1024), '2,5 MB');
  assert.equal(formatBytes(1.25 * 1024 * 1024 * 1024), '1,25 GB');
});

test('createUploadedLook, mergeLookbookItems, and removeLookById behave cleanly', () => {
  const created = createUploadedLook(
    'blob:test',
    '  Chaqueta negra  ',
    'abrigos',
    6,
    'Flash frontal',
    { aspect: 'landscape', bytes: 88000 }
  );
  assert.equal(created.title, 'Chaqueta negra');
  assert.equal(created.lookNumber, '07');
  assert.equal(created.aspect, 'landscape');
  assert.equal(created.bytes, 88000);
  assert.equal(created.isUploaded, true);

  const merged = mergeLookbookItems([created], LOOKBOOK_ITEMS);
  assert.equal(merged.length, 544);
  assert.equal(merged[0].id, created.id);

  const trimmed = removeLookById(merged, created.id);
  assert.equal(trimmed.length, 543);
});

test('validateImageFile enforces type and size checks', () => {
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 1024, name: 'ok.jpg' }), null);
  assert.ok(validateImageFile({ type: 'text/plain', size: 120, name: 'nota.txt' }));
  assert.ok(validateImageFile({ type: 'image/png', size: 25 * 1024 * 1024, name: 'grande.png' }));
});

test('cleanTitleFromFilename and stepLookIndex wrap cleanly', () => {
  assert.equal(cleanTitleFromFilename('foto_urbana-01.jpeg'), 'Foto urbana 01');
  assert.equal(cleanTitleFromFilename('.png'), 'Nueva lámina');
  assert.equal(stepLookIndex(0, 6, -1), 5);
  assert.equal(stepLookIndex(5, 6, 1), 0);
  assert.equal(stepLookIndex(2, 6, 1), 3);
  assert.equal(stepLookIndex(0, 0, 1), -1);
});
