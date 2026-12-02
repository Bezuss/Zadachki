class DSU {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i)
    this.rank = new Array(n).fill(0)
  }

  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]]
      x = this.parent[x]
    }
    return x
  }

  union(a, b) {
    const ra = this.find(a)
    const rb = this.find(b)
    if (ra === rb) return false
    if (this.rank[ra] < this.rank[rb]) {
      this.parent[ra] = rb
    } else if (this.rank[ra] > this.rank[rb]) {
      this.parent[rb] = ra
    } else {
      this.parent[rb] = ra
      this.rank[ra]++
    }
    return true
  }
}

function numIslands2(m, n, positions) {
  const dsu = new DSU(m * n)
  const land = new Uint8Array(m * n)
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]]
  const res = []
  let count = 0

  for (const [r, c] of positions) {
    const id = r * n + c
    if (!land[id]) {
      land[id] = 1
      count++
      for (const [dr, dc] of dirs) {
        const nr = r + dr
        const nc = c + dc
        if (nr < 0 || nc < 0 || nr >= m || nc >= n) continue
        const nid = nr * n + nc
        if (land[nid] && dsu.union(id, nid)) count--
      }
    }
    res.push(count)
  }
  return res
}

const tests = [
  [3, 3, [[0, 0], [0, 1], [1, 2], [2, 1]]],
  [1, 1, [[0, 0]]],
  [2, 2, [[0, 0], [0, 0], [1, 1], [0, 1]]],
  [3, 3, [[0, 0], [2, 2], [1, 1], [0, 1], [1, 2], [1, 0]]]
]

for (const [m, n, positions] of tests) {
  console.log(JSON.stringify(numIslands2(m, n, positions)))
}
