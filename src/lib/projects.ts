import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Shared publication filter and display order for every project list. */
export const getProjects = async (): Promise<Project[]> =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
