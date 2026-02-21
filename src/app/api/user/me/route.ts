import { NextResponse } from 'next/server';
import { auth } from '@insforge/nextjs/server';
import { createClient } from '@insforge/sdk';

export async function GET() {
  try {
    const { userId, token, user: authUser } = await auth();

    if (!userId || !token || !authUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const insforge = createClient({
      baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL || 'https://4rvzkt88.ap-southeast.insforge.app',
      edgeFunctionToken: token,
    });

    const userProfile = {
      id: userId,
      name: authUser.profile?.name || authUser.email.split('@')[0],
      email: authUser.email,
      image: authUser.profile?.avatar_url || '',
      provider: (authUser as any).providers?.[0] || 'email',
    };

    // Use the database SDK for cleaner operations
    // First, check if user exists
    const { data: existingUser, error: fetchError } = await insforge.database
      .from('users')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (fetchError) {
      console.error('Fetch user error:', fetchError);
      return NextResponse.json({ error: 'Database fetch failed' }, { status: 500 });
    }

    if (!existingUser) {
      // First time login - Create user
      const { error: insertError } = await insforge.database
        .from('users')
        .insert(userProfile);

      if (insertError) {
        console.error('Insert user error:', insertError);
        // If insert fails (maybe RLS), we'll still return the authUser for UI purposes
      }
    } else {
      // Existing user - Update profile if changed
      const { error: updateError } = await insforge.database
        .from('users')
        .update({
            name: userProfile.name,
            image: userProfile.image,
            provider: userProfile.provider,
        })
        .eq('id', userId);

      if (updateError) {
        console.error('Update user error:', updateError);
      }
    }

    return NextResponse.json({
      success: true,
      user: userProfile,
    });
  } catch (error) {
    console.error('GET /api/user/me error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
