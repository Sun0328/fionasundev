// app/api/blogs/route.ts
import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';

// GET: get all blogs
export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { created_at: 'desc' },
    });

    const serialized = blogs.map((blog) => ({
      ...blog,
      id: blog.id.toString(),
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch blogs' },
      { status: 500 }
    );
  }
}

// POST: create a new blog
export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.title || !data.author || !data.content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const blog = await prisma.blog.create({
      data: {
        title: data.title,
        author: data.author,
        content: data.content,
        photo: data.photo || null,
      },
    });

    revalidateTag('blogs');

    return NextResponse.json({
      ...blog,
      id: blog.id.toString(),
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating blog:', error);
    return NextResponse.json(
      { error: 'Failed to create blog' },
      { status: 500 }
    );
  }
}
