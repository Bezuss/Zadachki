function buildGraph(n, edges) {
  const graph = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) {
    graph[a].push(b)
    graph[b].push(a)
  }
  return graph
}

function findRoots(n, edges) {
  if (n === 1) return [0]

  const graph = buildGraph(n, edges)
  const degree = graph.map(list => list.length)
  let leaves = [...degree.keys()].filter(node => degree[node] === 1)
  let remaining = n

  while (remaining > 2) {
    remaining -= leaves.length
    const nextLeaves = []
    for (const leaf of leaves) {
      for (const next of graph[leaf]) {
        if (--degree[next] === 1) nextLeaves.push(next)
      }
    }
    leaves = nextLeaves
  }

  return leaves.sort((a, b) => a - b)
}

function main() {
  const cases = [
    [4, [[1, 0], [1, 2], [1, 3]]],
    [6, [[3, 0], [3, 1], [3, 2], [3, 4], [5, 4]]],
    [1, []],
    [2, [[0, 1]]],
    [7, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]]],
  ]

  for (const [n, edges] of cases) {
    console.log(n, JSON.stringify(edges), '->', findRoots(n, edges))
  }
}

main()
