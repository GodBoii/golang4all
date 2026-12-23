export function getNodeText(node) {
  if (node.type === 'text') {
    return node.value;
  }
  return (node.children || []).map(getNodeText).join('');
}

// Index actual headings after Markdown and raw HTML have been parsed. Reserve
// explicit anchors elsewhere in the article so a TOC link can't jump to one.
export function rehypeArticleHeadings() {
  return (tree) => {
    const headings = [];
    const used = new Set();
    const nextSuffix = new Map();

    function collect(node) {
      if (node.tagName === 'h2' || node.tagName === 'h3') {
        headings.push(node);
      } else if (node.properties?.id) {
        used.add(node.properties.id);
      }
      node.children?.forEach(collect);
    }
    collect(tree);

    for (const heading of headings) {
      const base = getNodeText(heading)
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-') || 'section';
      let suffix = nextSuffix.get(base) || 0;
      let id;
      do {
        id = suffix === 0 ? base : `${base}-${suffix}`;
        suffix += 1;
      } while (used.has(id));
      nextSuffix.set(base, suffix);
      used.add(id);
      heading.properties.id = id;
    }
  };
}
