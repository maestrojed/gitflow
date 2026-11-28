import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { tutorials, guides, intro } from '../lib/llms';

// https://llmstxt.org: a concise, Markdown map of the site for AI assistants.
export const GET: APIRoute = async () => {
  const tuts = await tutorials();
  const body = `${intro()}
## Guides

${guides.map((g) => `- [${g.title}](${site.url}${g.path}): ${g.desc}`).join('\n')}

## Tutorials

${tuts.map((t) => `- [${t.data.title}](${site.url}/tutorials/${t.id}.md): ${t.data.description}`).join('\n')}

## Optional

- [Full text of all tutorials](${site.url}/llms-full.txt): every tutorial in one Markdown file
- [Git resources](${site.url}/resources/): curated external links (Pro Git, nvie.com, trunkbaseddevelopment.com)
- [About](${site.url}/about/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
