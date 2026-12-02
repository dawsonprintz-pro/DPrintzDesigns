// Helper that returns all published works, in catalog-number order.
import { getCollection } from 'astro:content';

export async function getWorks() {
  const all = await getCollection('works', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.number - b.data.number || Number(b.data.year) - Number(a.data.year));
}

export const pad = (n: number) => String(n).padStart(2, '0');
