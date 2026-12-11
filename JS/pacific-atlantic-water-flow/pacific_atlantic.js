const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

function pacificAtlantic(heights) {
  const rows = heights.length;
  if (rows === 0) return [];
  const cols = heights[0].length;

  const makeGrid = () => Array.from({ length: rows }, () => new Array(cols).fill(false));
  const pacific = makeGrid();
  const atlantic = makeGrid();

  function dfs(seen, r, c) {
    seen[r][c] = true;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      if (seen[nr][nc] || heights[nr][nc] < heights[r][c]) continue;
      dfs(seen, nr, nc);
    }
  }

  for (let r = 0; r < rows; r++) {
    dfs(pacific, r, 0);
    dfs(atlantic, r, cols - 1);
  }
  for (let c = 0; c < cols; c++) {
    dfs(pacific, 0, c);
    dfs(atlantic, rows - 1, c);
  }

  const res = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (pacific[r][c] && atlantic[r][c]) res.push([r, c]);
    }
  }
  return res;
}

const grid = [
  [1, 2, 2, 3, 5],
  [3, 2, 3, 4, 4],
  [2, 4, 5, 3, 1],
  [6, 7, 1, 4, 5],
  [5, 1, 1, 2, 4],
];
console.log(pacificAtlantic(grid));
console.log(pacificAtlantic([[1]]));
