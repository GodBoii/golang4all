import assert from 'node:assert/strict';
import {test} from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import {rehypeSanitizeBlogHtml} from './sanitizeHast.mjs';
import {rehypeArticleHeadings} from './articleHeadings.mjs';

function headingIds(markdown) {
  const html = renderToStaticMarkup(React.createElement(ReactMarkdown, {
    rehypePlugins: [rehypeRaw, rehypeSanitizeBlogHtml, rehypeArticleHeadings],
  }, markdown));
  return Array.from(html.matchAll(/<h[23] id="([^"]+)">/g), ([, id]) => id);
}

test('allocates unique anchors even when an actual heading matches a suffixed ID', () => {
  const post = '## Setup!\n\n### Setup-1\n\n## Setup!\n\n## Setup!';
  assert.deepEqual(headingIds(post), ['setup', 'setup-1', 'setup-2', 'setup-3']);
  assert.deepEqual(headingIds('## Setup!'), ['setup']);
});

test('uses heading text, not Markdown syntax or a line inside a code fence', () => {
  const post = '## Using **Go** and `fmt`\n\n```txt\n## No heading\n```\n\n' +
    'Using Go and fmt\n---\n\n<h3>Using <em>Go</em> and fmt</h3>\n\n### !!!\n\n### ???';
  assert.deepEqual(headingIds(post), ['using-go-and-fmt', 'using-go-and-fmt-1',
    'using-go-and-fmt-2', 'section', 'section-1']);
});

test('leaves explicit anchors outside the table of contents available', () => {
  assert.deepEqual(headingIds('## Go\n\n<h4 id="go">Appendix</h4>\n\n### Go'), ['go-1', 'go-2']);
});
