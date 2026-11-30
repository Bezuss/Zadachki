function countIslands(grid) {
  const m = grid.length
  const n = grid[0].length
  const seen = grid.map(row => row.map(() => false))
  let count = 0

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= m || c >= n) return
    if (!grid[r][c] || seen[r][c]) return
    seen[r][c] = true
    dfs(r + 1, c)
    dfs(r - 1, c)
    dfs(r, c + 1)
    dfs(r, c - 1)
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] && !seen[r][c]) {
        count++
        dfs(r, c)
      }
    }
  }
  return count
}

function numIslands2(m, n, positions) {
  const grid = Array.from({ length: m }, () => new Array(n).fill(0))
  const res = []
  for (const [r, c] of positions) {
    grid[r][c] = 1
    res.push(countIslands(grid))
  }
  return res
}

console.log(numIslands2(3, 3, [[0, 0], [0, 1], [1, 2], [2, 1]]))
