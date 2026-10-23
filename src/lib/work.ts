import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;

// Ongoing work first, then newest year, then highest `order`.
export async function getWork(): Promise<WorkEntry[]> {
  const entries = await getCollection('work');

  return entries.sort((a, b) => Number(b.data.ongoing) - Number(a.data.ongoing) || b.data.year - a.data.year || b.data.order - a.data.order);
}

// "2022 – 2025 · Clerk.io"
export const workContext = (entry: WorkEntry) => [entry.data.timeline, entry.data.company].filter(Boolean).join(' · ');
