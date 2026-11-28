import { promises as fs } from 'fs';
import path from 'path';
import { get, put } from '@vercel/blob';
import { buildBlock, defaultBlocks, morningSkatePrograms, type StoredBlock } from '@/content/morningSkate';
import { useBlob } from '@/lib/newsStore';

// Morning Skate date blocks edited in /admin/morning-skate.
// - On Vercel (BLOB_READ_WRITE_TOKEN set): stored in Vercel Blob as morning-skate-blocks.json.
// - Locally: data/morning-skate-blocks.json.
// Until the first save, defaultBlocks in content/morningSkate.ts are used.

const FILE = path.join(process.cwd(), 'data', 'morning-skate-blocks.json');
const BLOB_NAME = 'morning-skate-blocks.json';

export async function readStoredBlocks(): Promise<StoredBlock[]> {
  try {
    if (useBlob) {
      const result = await get(BLOB_NAME, { access: 'public', useCache: false });
      if (!result || result.statusCode !== 200) return defaultBlocks;
      return JSON.parse(await new Response(result.stream).text());
    }
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch {
    return defaultBlocks;
  }
}

// Blocks ready for the registration form, soonest first. A block stays open for registration after it has started
// (never locked) and is only hidden once its last session has passed.
export async function readBlocks() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Toronto' });
  return (await readStoredBlocks())
    .map(buildBlock)
    .filter((b) => b.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
}

export async function writeBlocks(blocks: StoredBlock[]) {
  const json = JSON.stringify(blocks, null, 2);
  if (useBlob) {
    await put(BLOB_NAME, json, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    });
    return;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, json);
}

// Cleans up what the admin page sends; returns an error string if something is wrong.
export function parseBlocks(body: unknown): { blocks?: StoredBlock[]; error?: string } {
  if (!Array.isArray(body)) return { error: 'Invalid data.' };
  const ids = new Set<string>();
  const blocks: StoredBlock[] = [];
  for (const raw of body) {
    const b = (raw ?? {}) as Record<string, unknown>;
    const id = typeof b.id === 'string' ? b.id.trim() : '';
    const program = typeof b.program === 'string' ? b.program : '';
    const dates = Array.isArray(b.sessionDates) ? b.sessionDates : [];
    if (!id || ids.has(id)) return { error: 'Each block needs a unique id.' };
    if (!morningSkatePrograms.some((p) => p.id === program)) return { error: 'Choose an age group for every block.' };
    if (dates.length === 0 || dates.some((d) => typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d))) {
      return { error: 'Every block needs at least one valid session date.' };
    }
    ids.add(id);
    blocks.push({ id, program, sessionDates: Array.from(new Set(dates as string[])).sort(), ...(b.full === true ? { full: true } : {}), ...(b.closed === true ? { closed: true } : {}), ...(typeof b.sessionTime === 'string' && b.sessionTime.trim() ? { sessionTime: b.sessionTime.trim().slice(0, 40) } : {}) });
  }
  return { blocks };
}
