import assert from 'node:assert/strict';
import test from 'node:test';
import { cards } from '../src/data/catalog.mjs';
import { allPages } from '../src/lib/content.mjs';

const guides = new Map(allPages().filter(page => !page.generated).map(page => [`/${page.slug}/`, page]));

test('each guide opens with its page title in Markdown and search', () => {
  for (const [url, page] of guides) {
    assert.equal(page.markdown.split('\n')[0], `# ${page.title}`, url);
  }
});

test('catalog cards lead to guides in the corresponding Markdown index', () => {
  for (const { href, category } of cards) {
    assert.ok(guides.has(href), `Missing guide for ${href}`);
    const index = guides.get(category === 'APIs' ? '/api/' : '/project/');
    assert.ok(index.markdown.includes(`](${href})`), `Missing ${href} in ${index.slug}.md`);
  }
});
