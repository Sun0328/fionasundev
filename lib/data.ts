import { unstable_cache } from 'next/cache';
import { prisma } from '@/lib/prisma';
import type { Blog } from '@/types/blog';
import type { Project } from '@/types/project';

export const getBlogs = unstable_cache(
  async (): Promise<Blog[]> => {
    const rows = await prisma.blog.findMany({
      orderBy: { created_at: 'desc' },
    });
    return rows.map((b) => ({
      ...b,
      id: b.id.toString(),
      photo: b.photo ?? undefined,
      created_at: b.created_at.toISOString(),
    }));
  },
  ['blogs'],
  { tags: ['blogs'], revalidate: 60 }
);

export const getProjects = unstable_cache(
  async (): Promise<Project[]> => {
    const rows = await prisma.project.findMany({
      orderBy: { created_at: 'desc' },
    });
    return rows.map((p) => ({
      ...p,
      id: p.id.toString(),
      icon: p.icon ?? undefined,
      link: p.link ?? undefined,
      created_at: p.created_at.toISOString(),
    }));
  },
  ['projects'],
  { tags: ['projects'], revalidate: 60 }
);
