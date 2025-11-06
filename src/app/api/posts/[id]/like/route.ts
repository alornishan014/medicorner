import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// POST /api/posts/[id]/like - Like a post
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Check if post exists
    const post = await db.post.findUnique({
      where: { id: params.id }
    });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    // Track like
    const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';
    
    await db.analytics.create({
      data: {
        postId: params.id,
        type: 'like',
        ipAddress: clientIP,
        userAgent: userAgent
      }
    });

    // Increment like count
    const updatedPost = await db.post.update({
      where: { id: params.id },
      data: { likes: { increment: 1 } }
    });

    return NextResponse.json({ 
      success: true, 
      likes: updatedPost.likes 
    });
  } catch (error) {
    console.error('Like post error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}