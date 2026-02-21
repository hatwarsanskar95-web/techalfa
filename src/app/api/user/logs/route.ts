import { NextResponse } from 'next/server';
import { auth } from '@insforge/nextjs/server';
import { createClient } from '@insforge/sdk';

export async function GET() {
  try {
    const { userId, token } = await auth();

    if (!userId || !token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const insforge = createClient({
      baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || 'https://4rvzkt88.ap-southeast.insforge.app',
      edgeFunctionToken: token,
    });

    const { data: logs, error } = await insforge.database
      .from('fraud_logs')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      console.error('Fetch logs error:', error);
      return NextResponse.json({ error: 'Database fetch failed' }, { status: 500 });
    }

    return NextResponse.json(logs || []);
  } catch (error) {
    console.error('GET /api/user/logs error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
