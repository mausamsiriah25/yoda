import { NextRequest, NextResponse } from 'next/server';
import { getGameBySlug } from '@/data/games';
import { getSupabaseServerClient, isSupabaseConfigured } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { gameSlug, mode = 'Standard', score } = body ?? {};

    const game = getGameBySlug(gameSlug);
    if (!game) {
      return NextResponse.json({ error: 'Unknown game slug.' }, { status: 400 });
    }

    if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 10_000_000) {
      return NextResponse.json({ error: 'Invalid score value.' }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        ok: true,
        mode: 'local-only',
        message: 'Score accepted locally. Connect Supabase to persist cloud leaderboards.',
      });
    }

    const supabase = await getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Supabase unavailable.' }, { status: 500 });
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required for cloud score submission.' },
        { status: 401 }
      );
    }

    const { error } = await supabase.from('game_scores').insert({
      user_id: user.id,
      game_slug: game.slug,
      mode: String(mode).slice(0, 60),
      score: Math.floor(score),
      verified: true,
    });

    if (error) {
      return NextResponse.json({ error: 'Failed to save score.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true, mode: 'supabase' });
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }
}
