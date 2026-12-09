import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './i18n';
import { locales } from './i18n';

export const slugOf = (id: string) => id.split('/').slice(1).join('/');
export const langOf = (id: string) => id.split('/')[0] as Locale;

export async function getPosts(lang: Locale) {
  const all = await getCollection('blog', (e) => langOf(e.id) === lang && !e.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Find the translation of a post, if one exists in the other locale. */
export async function findTranslation(post: CollectionEntry<'blog'>, lang: Locale) {
  const key = post.data.translationKey;
  if (!key) return undefined;
  const target = locales.find((l) => l !== lang)!;
  const posts = await getPosts(target);
  return posts.find((p) => p.data.translationKey === key);
}

export async function getWork(lang: Locale) {
  const all = await getCollection('work', (e) => langOf(e.id) === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getResources() {
  const all = await getCollection('resources');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 220));
