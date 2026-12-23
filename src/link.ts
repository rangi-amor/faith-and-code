import { BOOKS } from './data/books';
import { findVersion } from './data/catalog';

export interface ReadLink {
  versionId: string;
  book: string;
  chapter: number;
  verses?: { from: number; to: number };
}

/** Clean base URL for the current deployment directory (works locally and on any GitHub Pages repo name). */
export const appUrl = () => new URL('./', location.href).href;

export const readPath = (versionId: string, book: string, chapter: number, verses?: { from: number; to: number }) =>
  `${versionId}/${book}/${chapter}${verses ? `/${verses.from === verses.to ? verses.from : `${verses.from}-${verses.to}`}` : ''}`;

const REF = 'ref';

export const shareUrl = (versionId: string, book: string, chapter: number, verses: { from: number; to: number }) => {
  const url = new URL(appUrl());
  url.search = `?${REF}=${readPath(versionId, book, chapter, verses)}`;
  url.hash = '/bible';
  return url.href;
};

export function readLinkFromLocation(): ReadLink | null {
  const ref = new URLSearchParams(location.search).get(REF);
  return ref ? parseReadPath(ref) : null;
}

export function searchWithoutRef(): string {
  const params = new URLSearchParams(location.search);
  params.delete(REF);
  const s = params.toString();
  return s ? `?${s}` : '';
}

function parseVerses(s?: string): ReadLink['verses'] {
  const m = /^(\d{1,3})(?:-(\d{1,3}))?$/.exec(s ?? '');
  if (!m) return undefined;
  const from = Number(m[1]);
  const to = m[2] ? Number(m[2]) : from;
  return from >= 1 && to >= from ? { from, to } : undefined;
}

export function parseReadPath(path: string): ReadLink | null {
  const [v, b, c, vs] = path.split('/').filter(Boolean).map((x) => decodeURIComponent(x).toLowerCase());
  const book = BOOKS.find((x) => x.id === b);
  if (!v || !book || !findVersion(v)) return null;
  const n = Math.trunc(Number(c));
  const chapter = Number.isFinite(n) ? Math.min(Math.max(n, 1), book.chapters) : 1;
  const verses = chapter === n ? parseVerses(vs) : undefined;
  return { versionId: v, book: book.id, chapter, ...(verses && { verses }) };
}

export const devotionalUrl = (dayId: number) => `${appUrl()}#/devotional/${dayId}`;

export function sheetFromHash(hash: string): { name: 'library' | 'study' | 'devotional'; day?: number } | null {
  if (hash === '#/library') return { name: 'library' };
  if (hash === '#/study') return { name: 'study' };
  const m = /^#\/devotional(?:\/(\d{1,3}))?$/.exec(hash);
  return m ? { name: 'devotional', ...(m[1] ? { day: Number(m[1]) } : {}) } : null;
}
