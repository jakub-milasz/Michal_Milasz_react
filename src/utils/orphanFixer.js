// Polish typography: keep one-letter words (a, i, o, u, w, z...) together with the next word.
export const fixOrphans = (text) => {
  if (typeof text !== 'string') return text;

  return text.replace(/ (\b[a-zA-ZóąśłężźńÓĄŚŁĘŽŹŃ]{1,1})\b /g, ' $1\u00A0');
};

// Works on text nodes only (never innerHTML), so React-rendered elements
// and their event handlers stay intact. Safe to call repeatedly.
export const runOrphanFixer = (root = document.getElementById('root')) => {
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest('textarea, input, script, style')
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const fixed = fixOrphans(node.nodeValue);
    if (fixed !== node.nodeValue) node.nodeValue = fixed;
  }
};
