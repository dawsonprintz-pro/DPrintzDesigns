// Helper that returns all published projects, newest first.
import { getCollection } from 'astro:content';

export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort(
    (a, b) => Number(b.data.year) - Number(a.data.year) || a.data.order - b.data.order
  );
}
