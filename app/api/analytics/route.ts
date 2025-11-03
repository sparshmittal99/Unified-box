import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { MessageChannel } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'week';
    const channel = searchParams.get('channel') as MessageChannel | null;
    
    const now = new Date();
    const startDate = new Date();
    
    switch (period) {
      case 'day':
        startDate.setDate(now.getDate() - 1);
        break;
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
    }
    
    const where = {
      createdAt: { gte: startDate },
      ...(channel && { channel }),
    };
    
    const messagesByChannel = await prisma.message.groupBy({
      by: ['channel'],
      where,
      _count: true,
    });
    
    const conversations = await prisma.message.findMany({
      where: {
        ...where,
        direction: 'inbound',
      },
      include: {
        contact: {
          include: {
            messages: {
              where: {
                direction: 'outbound',
                createdAt: { gte: startDate },
              },
              orderBy: { createdAt: 'asc' },
              take: 1,
            },
          },
        },
      },
    });
    
    const responseTimes = conversations
      .filter(msg => msg.contact.messages.length > 0)
      .map(msg => {
        const responseTime =
          msg.contact.messages[0].createdAt.getTime() - msg.createdAt.getTime();
        return responseTime / 1000 / 60;
      });
    
    const avgResponseTime =
      responseTimes.length > 0
        ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length
        : 0;
    
    const messagesByStatus = await prisma.message.groupBy({
      by: ['status'],
      where,
      _count: true,
    });
    
    const topContacts = await prisma.contact.findMany({
      take: 10,
      include: {
        _count: {
          select: { messages: true },
        },
      },
      orderBy: {
        messages: {
          _count: 'desc',
        },
      },
    });
    
    return NextResponse.json({
      messagesByChannel: messagesByChannel.map(m => ({
        channel: m.channel,
        count: m._count,
      })),
      avgResponseTime: Math.round(avgResponseTime),
      messagesByStatus: messagesByStatus.map(m => ({
        status: m.status,
        count: m._count,
      })),
      topContacts: topContacts.map(c => ({
        id: c.id,
        name: c.name || c.email || c.phone,
        messageCount: c._count.messages,
      })),
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
