function longestLength(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  const len = new Array(n).fill(1);
  let best = 1;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        len[i] = Math.max(len[i], len[j] + 1);
      }
    }
    best = Math.max(best, len[i]);
  }
  return best;
}

function findNumberOfLIS(nums) {
  return 0;
}

console.log(longestLength([1, 3, 5, 4, 7]));
console.log(findNumberOfLIS([1, 3, 5, 4, 7]));
