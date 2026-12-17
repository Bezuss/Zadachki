class SnapshotArray {
  constructor(length) {
    this.history = Array.from({ length }, () => [[0, 0]]);
    this.snapId = 0;
  }

  set(index, value) {
    const list = this.history[index];
    const last = list[list.length - 1];
    if (last[0] === this.snapId) {
      last[1] = value;
    } else {
      list.push([this.snapId, value]);
    }
  }

  snap() {
    return this.snapId++;
  }

  get(index, snapId) {
    const list = this.history[index];
    let lo = 0;
    let hi = list.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (list[mid][0] <= snapId) lo = mid;
      else hi = mid - 1;
    }
    return list[lo][1];
  }
}

const arr = new SnapshotArray(3);
arr.set(0, 5);
console.log(arr.snap());
arr.set(0, 6);
console.log(arr.get(0, 0));
console.log(arr.snap());
console.log(arr.get(0, 1));
console.log(arr.get(2, 1));
arr.set(1, 9);
arr.set(1, 10);
console.log(arr.snap());
console.log(arr.get(1, 1));
console.log(arr.get(1, 2));
