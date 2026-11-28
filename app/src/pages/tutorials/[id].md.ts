import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../site.config';
import { tutorials } from '../../lib/llms';

// Plain-Markdown copy of each tutorial (/tutorials/<id>.md), linked from /llms.txt.
export const getStaticPaths: GetStaticPaths = async () =>
  (await tutorials()).map((entry) => ({ params: { id: entry.id }, props: { entry } }));

export const GET: APIRoute = ({ props }) => {
  const { entry } = props as { entry: Awaited<ReturnType<typeof tutorials>>[number] };
  const body = `# ${entry.data.title}\n\n> ${entry.data.description}\n\nSource: ${site.url}/tutorials/${entry.id}/\n\n${entry.body?.trim()}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
