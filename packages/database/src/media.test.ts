import { describe, expect, it } from 'vitest';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { photograph, photographs } from './media';

describe('reviewed media', () => {
  it.each([
    { author: '' },
    { alt: '' },
    { source: 'https://example.org/no-evidence' },
    { original: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/other.jpg' },
    { licence: 'Unknown' },
    { status: 'UNLICENSED' },
    { reviewed: 'not-a-date' },
    { id: '../unsafe' },
    { sha256: 'x' },
  ])('rejects invalid provenance %o', (change) => {
    expect(photograph.safeParse({ ...photographs[0], ...change }).success).toBe(false);
  });
  it('ships every declared WebP width without camera metadata', async () => {
    expect(new Set(photographs.map((p) => p.kind))).toEqual(
      new Set(['food', 'destination', 'people', 'culture']),
    );
    for (const p of photographs) {
      for (const width of [480, p.width]) {
        const path = fileURLToPath(
          new URL(
            '../../../apps/web/public/media/' + p.id + '-' + width + '.webp',
            import.meta.url,
          ),
        );
        const meta = await sharp(path).metadata();
        expect(meta.width).toBe(width);
        expect(meta.format).toBe('webp');
        expect(meta.exif).toBeUndefined();
      }
    }
  });
});
