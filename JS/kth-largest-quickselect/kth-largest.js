function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

function partition(arr, lo, hi) {
  swap(arr, lo + Math.floor(Math.random() * (hi - lo + 1)), hi);
  const pivot = arr[hi];
  let store = lo;
  for (let i = lo; i < hi; i++) {
    if (arr[i] < pivot) swap(arr, i, store++);
  }
  swap(arr, store, hi);
  return store;
}

function findKthLargest(nums, k) {
  if (!Array.isArray(nums) || k < 1 || k > nums.length) return undefined;
  const arr = [...nums];
  const target = arr.length - k;
  let lo = 0;
  let hi = arr.length - 1;
  while (lo < hi) {
    const p = partition(arr, lo, hi);
    if (p === target) return arr[p];
    if (p < target) lo = p + 1;
    else hi = p - 1;
  }
  return arr[lo];
}

const tests = [
  [[3, 2, 1, 5, 6, 4], 2],
  [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4],
  [[1], 1],
  [[7, 7, 7, 7], 3],
  [[-1, -5, 0, 9], 4],
  [[1, 2], 3],
];

for (const [nums, k] of tests) {
  const expected = [...nums].sort((a, b) => b - a)[k - 1];
  console.log(JSON.stringify(nums), k, findKthLargest(nums, k), expected);
}
