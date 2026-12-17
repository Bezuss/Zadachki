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
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i][0] <= snapId) return list[i][1];
    }
    return 0;
  }
}

const arr = new SnapshotArray(3);
arr.set(0, 5);
console.log(arr.snap());
arr.set(0, 6);
console.log(arr.get(0, 0));
