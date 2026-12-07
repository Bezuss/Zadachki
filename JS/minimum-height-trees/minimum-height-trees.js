function buildGraph(n, edges) {
  const graph = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) {
    graph[a].push(b)
    graph[b].push(a)
  }
  return graph
}

function height(graph, node, parent) {
  let best = 0
  for (const next of graph[node]) {
    if (next !== parent) {
      best = Math.max(best, 1 + height(graph, next, node))
    }
  }
  return best
}

const graph = buildGraph(4, [[1, 0], [1, 2], [1, 3]])
console.log(height(graph, 0, -1))
console.log(height(graph, 1, -1))
