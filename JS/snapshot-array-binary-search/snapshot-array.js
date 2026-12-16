class SnapshotArray {
  constructor(length) {
    this.length = length;
    this.current = new Array(length).fill(0);
    this.snapshots = [];
  }

  set(index, value) {
    this.current[index] = value;
  }

  snap() {
    this.snapshots.push([...this.current]);
    return this.snapshots.length - 1;
  }

  get(index, snapId) {
    return this.snapshots[snapId][index];
  }
}

const arr = new SnapshotArray(3);
arr.set(0, 5);
console.log(arr.snap());
arr.set(0, 6);
console.log(arr.get(0, 0));
