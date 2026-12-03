function networkDelayTime(times, n, k) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of times) {
    graph[u].push([v, w]);
  }

  const dist = new Array(n + 1).fill(Infinity);
  dist[k] = 0;
  const queue = [[0, k]];

  while (queue.length > 0) {
    queue.sort((a, b) => b[0] - a[0]);
    const [d, u] = queue.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        queue.push([nd, v]);
      }
    }
  }

  let max = 0;
  for (let i = 1; i <= n; i++) {
    max = Math.max(max, dist[i]);
  }
  return max;
}

console.log(networkDelayTime([[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2));
console.log(networkDelayTime([[1, 2, 1]], 2, 1));
console.log(networkDelayTime([[1, 2, 1]], 2, 2));
