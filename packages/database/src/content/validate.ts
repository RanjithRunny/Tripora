import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { photographs } from '../media';
import { schema, identity, kinds, type Item, type Content } from './schema';

export const assets = new Map(photographs.map((p) => [p.id, p]));
export function validateContent(input: unknown): Content {
  const parsed = schema.safeParse(input);
  if (!parsed.success)
    throw new Error(
      parsed.error.issues.map((i) => i.path.join('.') + ' — ' + i.message).join('\n'),
    );
  const data = parsed.data;
  const errors: string[] = [];
  const seen = new Set<string>();
  const refs = new Map<string, Item>();
  const sources = new Map(data.sources.map((s) => [s.slug, s]));
  function unique(value: string, at: string) {
    if (seen.has(value)) errors.push(at + ' duplicate ' + value);
    seen.add(value);
  }
  for (const kind of kinds) {
    for (const [i, row] of data[kind].entries()) {
      const at = kind + '[' + i + ']';
      const key = kind + ':' + identity(row);
      unique(key, at);
      refs.set(key, row);
      if ('name' in row)
        unique(
          [
            'name',
            kind,
            'country' in row ? row.country : 'city' in row ? row.city : '',
            row.name.toLowerCase().normalize('NFKC'),
          ].join(':'),
          at,
        );
      if ('url' in row) unique('url:' + row.url, at);
      if ('dish' in row) unique('rank:' + row.city + ':' + row.rank, at);
      if ('targets' in row)
        for (const target of row.targets) unique('image:' + target + ':' + row.rank, at);
    }
  }
  for (const kind of kinds) {
    for (const [i, row] of data[kind].entries()) {
      const at = kind + '[' + i + ']';
      const fail = (reason: string) => errors.push(at + ' ' + reason);
      const ready = row.state !== 'DRAFT';
      const published = row.state === 'PUBLISHED';
      function reference(key: string, attachment = false) {
        const parent = refs.get(key);
        if (!parent) fail('unknown reference ' + key);
        else if (published && parent.state !== 'PUBLISHED') fail('unpublished dependency ' + key);
        else if (published && row.published && parent.published && parent.published > row.published)
          fail('publication precedes dependency ' + key);
        else if (ready && !attachment && parent.state === 'DRAFT') fail('draft dependency ' + key);
      }
      if (ready && (!row.reviewer || !row.reviewed)) fail('reviewer and reviewed date required');
      if (published !== Boolean(row.published)) fail('published date required only for PUBLISHED');
      if (row.published && row.reviewed && row.published < row.reviewed)
        fail('publication precedes review');
      if ('url' in row) {
        if (row.reviewed && row.reviewed < row.accessed) fail('review precedes access');
      } else {
        if (row.source) {
          reference('sources:' + row.source);
          const source = sources.get(row.source);
          if (source && row.reviewed && row.reviewed < source.accessed)
            fail('review precedes source access');
        } else if (ready) fail('source required');
      }
      if ('country' in row) {
        reference('countries:' + row.country);
        if (ready && !row.summary) fail('city summary required');
        if ((row.latitude === undefined) !== (row.longitude === undefined))
          fail('coordinates must be a pair');
      }
      if ('city' in row) reference('cities:' + row.city);
      if ('dish' in row) reference('dishes:' + row.dish);
      if (
        ready &&
        (kind === 'dishes' || kind === 'attractions') &&
        (!('description' in row) || !row.description)
      )
        fail('description required');
      if ('targets' in row) {
        const photo = assets.get(row.slug);
        if (!photo) fail('not in reviewed photo manifest');
        else {
          if (!row.source || sources.get(row.source)?.url !== photo.source)
            fail('media source mismatch');
          for (const width of [480, photo.width]) {
            if (
              !existsSync(
                new URL(
                  '../../../../apps/web/public/media/' + photo.id + '-' + width + '.webp',
                  import.meta.url,
                ),
              )
            )
              fail('missing image variant ' + width);
          }
        }
        for (const target of row.targets) {
          const [type, id] = target.split(':');
          if ((type === 'dish') !== (photo?.kind === 'food'))
            fail('image kind does not match target');
          reference(
            type === 'country'
              ? 'countries:' + id
              : type === 'city'
                ? 'cities:' + id
                : 'dishes:' + id,
            true,
          );
        }
      }
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return data;
}

export function loadContent(directory: string) {
  const names = readdirSync(directory).filter((n) => n.endsWith('.json'));
  for (const name of names)
    if (!kinds.some((kind) => name === kind + '.json')) throw new Error('Unexpected file ' + name);
  return validateContent(
    Object.fromEntries(
      kinds.map((kind) => {
        const name = kind + '.json';
        if (!names.includes(name)) throw new Error('Missing ' + name);
        try {
          return [kind, JSON.parse(readFileSync(join(directory, name), 'utf8')) as unknown];
        } catch {
          throw new Error('Cannot read JSON in ' + name);
        }
      }),
    ),
  );
}
