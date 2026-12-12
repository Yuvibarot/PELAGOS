import { readFile } from 'node:fs/promises';

const graph = JSON.parse(await readFile('curriculum/dependency-graph.json', 'utf8'));
const nodeIds = new Set(graph.nodes.map((node) => node.id));
const errors = [];
const outgoing = new Map(graph.nodes.map((node) => [node.id, []]));
for (const edge of graph.edges) {
  if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) errors.push(`Edge references missing node: ${edge.from} -> ${edge.to}`);
  if (edge.from === edge.to) errors.push(`Self-cycle at ${edge.from}`);
  outgoing.get(edge.from)?.push(edge.to);
}

const visiting = new Set();
const visited = new Set();
function visit(node, path = []) {
  if (visiting.has(node)) return [...path, node];
  if (visited.has(node)) return [];
  visiting.add(node);
  for (const next of outgoing.get(node) ?? []) {
    const cycle = visit(next, [...path, node]);
    if (cycle.length) return cycle;
  }
  visiting.delete(node);
  visited.add(node);
  return [];
}

for (const node of nodeIds) {
  const cycle = visit(node);
  if (cycle.length) errors.push(`Dependency cycle: ${cycle.join(' -> ')}`);
}

console.log(JSON.stringify({ nodes: graph.nodes.length, edges: graph.edges.length, errors }, null, 2));
if (errors.length) process.exit(1);
