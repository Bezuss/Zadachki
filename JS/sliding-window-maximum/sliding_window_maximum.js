function maxSlidingWindow(nums, k) {
  if (!nums.length || k <= 0) {
    return [];
  }
  const result = [];
  const deque = new Array(nums.length);
  let head = 0;
  let tail = 0;

  for (let i = 0; i < nums.length; i++) {
    while (tail > head && nums[deque[tail - 1]] <= nums[i]) {
      tail--;
    }
    deque[tail++] = i;

    if (deque[head] <= i - k) {
      head++;
    }
    if (i >= k - 1) {
      result.push(nums[deque[head]]);
    }
  }

  return result;
}

const tests = [
  [[1, 3, -1, -3, 5, 3, 6, 7], 3],
  [[1], 1],
  [[9, 11], 2],
  [[4, -2], 1],
  [[7, 2, 4], 2],
  [[5, 5, 5, 5], 3],
];

for (const [nums, k] of tests) {
  console.log(JSON.stringify(nums), k, '->', JSON.stringify(maxSlidingWindow(nums, k)));
}
