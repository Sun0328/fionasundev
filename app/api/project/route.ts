import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';

// GET: get all projects
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { created_at: 'desc' },
    });

    const serialized = projects.map((project) => ({
      ...project,
      id: project.id.toString(),
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST: create a new project
export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.title || !data.description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon || null,
        link: data.link || null,
      },
    });

    revalidateTag('projects');

    return NextResponse.json({
      ...project,
      id: project.id.toString(),
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
