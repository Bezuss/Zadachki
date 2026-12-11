const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

function pacificAtlantic(heights) {
  const rows = heights.length;
  if (rows === 0 || heights[0].length === 0) return [];
  const cols = heights[0].length;

  const makeGrid = () => Array.from({ length: rows }, () => new Array(cols).fill(false));

  const flood = (seen, sources) => {
    const stack = [];
    for (const [r, c] of sources) {
      if (!seen[r][c]) {
        seen[r][c] = true;
        stack.push([r, c]);
      }
    }
    while (stack.length) {
      const [r, c] = stack.pop();
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
        if (seen[nr][nc] || heights[nr][nc] < heights[r][c]) continue;
        seen[nr][nc] = true;
        stack.push([nr, nc]);
      }
    }
    return seen;
  };

  const pacificSources = [];
  const atlanticSources = [];
  for (let r = 0; r < rows; r++) {
    pacificSources.push([r, 0]);
    atlanticSources.push([r, cols - 1]);
  }
  for (let c = 0; c < cols; c++) {
    pacificSources.push([0, c]);
    atlanticSources.push([rows - 1, c]);
  }

  const pacific = flood(makeGrid(), pacificSources);
  const atlantic = flood(makeGrid(), atlanticSources);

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
console.log(JSON.stringify(pacificAtlantic(grid)));
console.log(JSON.stringify(pacificAtlantic([[1]])));
console.log(JSON.stringify(pacificAtlantic([[1, 1], [1, 1]])));
console.log(JSON.stringify(pacificAtlantic([])));
