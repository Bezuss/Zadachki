function findNumberOfLIS(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  const len = new Array(n).fill(1);
  const count = new Array(n).fill(1);
  let best = 1;

  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] >= nums[i]) continue;
      if (len[j] + 1 > len[i]) {
        len[i] = len[j] + 1;
        count[i] = count[j];
      } else if (len[j] + 1 === len[i]) {
        count[i] += count[j];
      }
    }
    best = Math.max(best, len[i]);
  }

  let total = 0;
  for (let i = 0; i < n; i++) {
    if (len[i] === best) total += count[i];
  }
  return total;
}

const tests = [
  [1, 3, 5, 4, 7],
  [2, 2, 2, 2, 2],
  [],
  [1, 2, 4, 3, 5, 4, 7, 2],
  [5, 4, 3, 2, 1],
];

for (const t of tests) {
  console.log(JSON.stringify(t), '->', findNumberOfLIS(t));
}
