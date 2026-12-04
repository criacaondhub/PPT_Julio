export type HeadlinePart = { text: string; highlight?: boolean } | { br: true }

/** Converte texto com ==destaque== e \n em partes de título. */
export function toParts(rich: string): HeadlinePart[] {
  return rich
    .split(/(==[^=]+==|\n)/g)
    .filter((p) => p !== '')
    .map((p): HeadlinePart => {
      if (p === '\n') return { br: true }
      if (p.startsWith('==')) return { text: p.slice(2, -2), highlight: true }
      return { text: p }
    })
}
