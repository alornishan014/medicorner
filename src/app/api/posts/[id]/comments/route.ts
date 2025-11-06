import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST /api/posts/[id]/comments - Add comment to post
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { name, content } = await request.json();

    if (!name || !content) {
      return NextResponse.json({ error: 'Name and content are required' }, { status: 400 });
    }

    if (name.length > 100 || content.length > 1000) {
      return NextResponse.json({ error: 'Name or content too long' }, { status: 400 });
    }

    // Check if post exists
    const post = await db.post.findUnique({
      where: { id: params.id }
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    const comment = await db.comment.create({
      data: {
        postId: params.id,
        name: name.trim(),
        content: content.trim()
      }
    });

    return NextResponse.json({ success: true, comment });
  } catch (error) {
    console.error('Add comment error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// GET /api/posts/[id]/comments - Get comments for post
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const skip = (page - 1) * limit;

    const comments = await db.comment.findMany({
      where: { postId: params.id },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    });

    const total = await db.comment.count({
      where: { postId: params.id }
    });

    return NextResponse.json({
      comments,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get comments error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}