// Illustrative directed, unweighted graph. Each distinct caller/callee pair is one edge.
export const positions = {
  Web: [125, 46], App: [395, 46],
  Orders: [260, 154],
  Billing: [125, 262], Stock: [395, 262],
  Bank: [125, 364], Store: [395, 364],
} as const;

export type FileName = keyof typeof positions;
type Call = { from: FileName; to: FileName; path: string };
const files = Object.keys(positions) as FileName[];
const calls: Call[] = [
  { from: 'Web', to: 'Orders', path: 'M125 71 C125 113 222 87 222 121' },
  { from: 'App', to: 'Orders', path: 'M395 71 C395 113 298 87 298 121' },
  { from: 'Orders', to: 'Billing', path: 'M222 179 C222 218 125 193 125 229' },
  { from: 'Orders', to: 'Stock', path: 'M298 179 C298 218 395 193 395 229' },
  { from: 'Billing', to: 'Bank', path: 'M125 287 V331' },
  { from: 'Stock', to: 'Store', path: 'M395 287 V331' },
];
const shortcut: Call = { from: 'Web', to: 'Billing', path: 'M73 71 V229' };

// Breadth-first search counts shortest paths, including ties, for each source.
function shortestPaths(edges: Call[], start: FileName) {
  const paths = new Map([[start, { distance: 0, count: 1 }]]);
  const queue = [start];
  for (const current of queue) {
    const { distance, count } = paths.get(current)!;
    for (const { from, to } of edges) {
      if (from !== current) continue;
      const seen = paths.get(to);
      if (!seen) {
        paths.set(to, { distance: distance + 1, count });
        queue.push(to);
      } else if (seen.distance === distance + 1) {
        seen.count += count;
      }
    }
  }
  return paths;
}

function analyze(edges: Call[]) {
  const ego = 'Orders';
  const incoming = edges.filter(e => e.to === ego).map(e => e.from);
  const outgoing = edges.filter(e => e.from === ego).map(e => e.to);
  const neighbors = new Set([...incoming, ...outgoing]);
  const ties = edges.filter(e => neighbors.has(e.from) && neighbors.has(e.to)).length;
  const possible = neighbors.size * (neighbors.size - 1);

  // Raw directed betweenness excludes endpoints and unreachable pairs.
  const downstream = shortestPaths(edges, ego);
  let betweenness = 0;
  for (const source of files) {
    if (source === ego) continue;
    const paths = shortestPaths(edges, source);
    const first = paths.get(ego);
    if (!first) continue;
    for (const [target, last] of downstream) {
      if (target === ego || source === target) continue;
      const direct = paths.get(target)!;
      if (first.distance + last.distance === direct.distance) {
        betweenness += first.count * last.count / direct.count;
      }
    }
  }
  // Remove the ego and ignore edge directions to count weakly connected groups.
  const remaining = new Set(neighbors);
  const groups: FileName[][] = [];
  for (const start of remaining) {
    const group = [start];
    remaining.delete(start);
    for (const node of group) {
      for (const { from, to } of edges) {
        if (node !== from && node !== to) continue;
        const next = node === from ? to : from;
        if (remaining.delete(next)) group.push(next);
      }
    }
    groups.push(group);
  }

  const fromWeb = shortestPaths(edges, 'Web');
  return { files, edges, neighbors, incoming, outgoing, ties, possible, betweenness, groups, fromWeb };
}

export const original = analyze(calls);
export const withShortcut = analyze([...calls, shortcut]);
