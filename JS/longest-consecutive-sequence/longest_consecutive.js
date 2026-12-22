function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;

  for (const n of set) {
    if (set.has(n - 1)) continue;
    let len = 1;
    while (set.has(n + len)) len++;
    best = Math.max(best, len);
  }

  return best;
}

const cases = [
  [100, 4, 200, 1, 3, 2],
  [0, 3, 7, 2, 5, 8, 4, 6, 0, 1],
  [],
  [5],
  [1, 2, 2, 3],
  [-2, -1, 0, 10],
];

for (const c of cases) {
  console.log(JSON.stringify(c), '->', longestConsecutive(c));
}
