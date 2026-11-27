import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAuthorized } from '@/lib/newsStore';
import { parseBlocks, readStoredBlocks, writeBlocks } from '@/lib/skateStore';

export const dynamic = 'force-dynamic';

// The admin page reads the stored blocks here…
export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(await readStoredBlocks());
}

// …and saves the whole list back.
export async function PUT(request: NextRequest) {
  if (!isAuthorized(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { blocks, error } = parseBlocks(await request.json().catch(() => null));
  if (!blocks) return NextResponse.json({ error }, { status: 400 });
  await writeBlocks(blocks);
  revalidatePath('/morning-skate', 'layout');
  return NextResponse.json(blocks);
}
