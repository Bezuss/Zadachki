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

function bruteForce(n, edges) {
  const graph = buildGraph(n, edges)
  const heights = graph.map((_, node) => height(graph, node, -1))
  const lowest = Math.min(...heights)
  return heights.flatMap((h, node) => (h === lowest ? [node] : []))
}

console.log(bruteForce(4, [[1, 0], [1, 2], [1, 3]]))
console.log(bruteForce(6, [[3, 0], [3, 1], [3, 2], [3, 4], [5, 4]]))
