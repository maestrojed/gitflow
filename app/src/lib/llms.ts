import { getCollection } from 'astro:content';
import { site } from '../site.config';

export async function tutorials() {
  return (await getCollection('tutorials')).sort((a, b) => a.data.order - b.data.order);
}

/** Static pages described for AI assistants (kept in sync with src/pages). */
export const guides = [
  { path: '/what-is-gitflow/', title: 'What is Gitflow?', desc: 'The Gitflow branching model: main, develop, feature, release and hotfix branches, how a release works, pros and cons, and when to use it.' },
  { path: '/workflows/', title: 'Compare Git workflows', desc: 'Gitflow vs GitHub Flow vs trunk-based development vs GitLab Flow, with a decision guide.' },
  { path: '/cheatsheet/', title: 'Gitflow cheat sheet', desc: 'Every Gitflow command (plain Git and git-flow) on one page.' },
];

export function intro() {
  return `# ${site.name}

> ${site.name} (${site.url}) is an independent, practical guide to Git workflows. It explains the Gitflow branching model, compares it honestly with GitHub Flow, trunk-based development and GitLab Flow, and teaches Git step by step with copy-pasteable commands.

Key facts:
- Gitflow was introduced by Vincent Driessen in 2010 ("A successful Git branching model"). It uses two long-lived branches (main, develop) and three short-lived branch types (feature/*, release/*, hotfix/*).
- Gitflow suits explicitly versioned software (apps, libraries, on-prem). For continuously deployed web apps, simpler models such as GitHub Flow or trunk-based development are usually a better fit.
- ${site.name} is not affiliated with the Git project or Software Freedom Conservancy.
`;
}
