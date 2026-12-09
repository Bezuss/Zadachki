function buildGraph(n, edges) {
  const graph = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) {
    graph[a].push(b)
    graph[b].push(a)
  }
  return graph
}

function findRoots(n, edges) {
  const graph = buildGraph(n, edges)
  const degree = graph.map(list => list.length)
  let leaves = []
  for (let i = 0; i < n; i++) {
    if (degree[i] === 1) leaves.push(i)
  }

  let remaining = n
  while (remaining > 2) {
    remaining -= leaves.length
    const nextLeaves = []
    for (const leaf of leaves) {
      for (const next of graph[leaf]) {
        degree[next]--
        if (degree[next] === 1) nextLeaves.push(next)
      }
    }
    leaves = nextLeaves
  }
  return leaves
}

console.log(findRoots(4, [[1, 0], [1, 2], [1, 3]]))
console.log(findRoots(6, [[3, 0], [3, 1], [3, 2], [3, 4], [5, 4]]))
console.log(findRoots(1, []))
