/** Utilidades de DOM y formato compartidas por la interfaz. */
function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'style') Object.assign(node.style, value);
    else if (key.startsWith('on')) node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'value') node.value = value;
    else node.setAttribute(key, value);
  }
  children.flat(Infinity).forEach((c) => {
    if (c === null || c === undefined || c === false) return;
    node.append(c instanceof Node ? c : String(c));
  });
  return node;
}

const fmtK = (n) => `${n}K`;
const fmtT = (n) => (n === null || n === undefined ? '—' : `${Number(n.toFixed(3))}`);
const fmtPct = (n) => `${Number(n.toFixed(1))}%`;
