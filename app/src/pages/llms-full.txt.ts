import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { tutorials, intro } from '../lib/llms';

export const GET: APIRoute = async () => {
  const tuts = await tutorials();
  const body = [
    intro(),
    ...tuts.map((t) => `---\n\n# ${t.data.title}\n\nSource: ${site.url}/tutorials/${t.id}/\nLevel: ${t.data.level} · Updated: ${t.data.updated.toISOString().slice(0, 10)}\n\n${t.body?.trim()}\n`),
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
