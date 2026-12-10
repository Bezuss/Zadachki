const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

function flows(heights, sr, sc) {
  const rows = heights.length;
  const cols = heights[0].length;
  const seen = new Set([sr * cols + sc]);
  const stack = [[sr, sc]];
  let pac = false;
  let atl = false;
  while (stack.length) {
    const [r, c] = stack.pop();
    if (r === 0 || c === 0) pac = true;
    if (r === rows - 1 || c === cols - 1) atl = true;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      if (seen.has(nr * cols + nc)) continue;
      if (heights[nr][nc] > heights[r][c]) continue;
      seen.add(nr * cols + nc);
      stack.push([nr, nc]);
    }
  }
  return pac && atl;
}

function pacificAtlantic(heights) {
  const res = [];
  for (let r = 0; r < heights.length; r++) {
    for (let c = 0; c < heights[0].length; c++) {
      if (flows(heights, r, c)) res.push([r, c]);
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
