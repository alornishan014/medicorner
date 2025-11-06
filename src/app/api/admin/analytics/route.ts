import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET /api/admin/analytics - Get analytics data (admin only)
export async function GET(request: NextRequest) {
  try {
    // Verify admin authentication
    const token = request.cookies.get('admin_token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [adminId] = decoded.split(':');
    
    if (!adminId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = await db.admin.findUnique({ where: { id: adminId } });
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'week'; // day, week, month

    // Calculate date range
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'day':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }

    // Get visitor analytics
    const visitors = await db.analytics.groupBy({
      by: ['type'],
      where: {
        type: 'visit',
        createdAt: { gte: startDate }
      },
      _count: { id: true }
    });

    // Get post analytics
    const postAnalytics = await db.post.findMany({
      select: {
        id: true,
        title: true,
        views: true,
        likes: true,
        _count: {
          select: { comments: true }
        }
      },
      orderBy: { views: 'desc' },
      take: 10
    });

    // Get search trends
    const searchTrends = await db.searchTrend.findMany({
      orderBy: { count: 'desc' },
      take: 10
    });

    // Get daily stats
    const dailyStats = await db.$queryRaw`
      SELECT 
        DATE(createdAt) as date,
        COUNT(*) as visits,
        SUM(CASE WHEN type = 'view' THEN 1 ELSE 0 END) as views,
        SUM(CASE WHEN type = 'like' THEN 1 ELSE 0 END) as likes
      FROM Analytics 
      WHERE createdAt >= ${startDate}
      GROUP BY DATE(createdAt)
      ORDER BY date DESC
    `;

    // Get category stats
    const categoryStats = await db.post.groupBy({
      by: ['category'],
      where: { published: true },
      _count: { id: true },
      _sum: { views: true, likes: true }
    });

    return NextResponse.json({
      period,
      visitors: visitors[0]?._count.id || 0,
      postAnalytics,
      searchTrends,
      dailyStats,
      categoryStats,
      totalPosts: await db.post.count({ where: { published: true } }),
      totalComments: await db.comment.count(),
      totalViews: await db.post.aggregate({ _sum: { views: true } }),
      totalLikes: await db.post.aggregate({ _sum: { likes: true } })
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}