import { createHash } from 'node:crypto';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { photographs } from '../src/media';

const output = new URL('../../../apps/web/public/media/', import.meta.url);
await mkdir(output, { recursive: true });
for (const p of photographs) {
  const bytes = await readFile(
    new URL('../../../.media-originals/' + p.id + '.jpg', import.meta.url),
  );
  if (createHash('sha256').update(bytes).digest('hex') !== p.sha256)
    throw new Error('Unreviewed file: ' + p.id);
  for (const width of [480, p.width]) {
    const { data, info } = await sharp(bytes)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
    if (info.width !== width) throw new Error('Incorrect variant width for ' + p.id);

    await writeFile(new URL(p.id + '-' + width + '.webp', output), data);
  }
}
