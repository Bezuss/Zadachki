function minMeetingRooms(intervals) {
  const starts = intervals.map(([s]) => s).sort((a, b) => a - b);
  const ends = intervals.map(([, e]) => e).sort((a, b) => a - b);
  let rooms = 0;
  let j = 0;
  for (const start of starts) {
    if (start >= ends[j]) {
      j++;
    } else {
      rooms++;
    }
  }
  return rooms;
}

const tests = [
  [[0, 30], [5, 10], [15, 20]],
  [[7, 10], [2, 4]],
  [],
  [[1, 5], [2, 6], [3, 7], [4, 8]],
  [[1, 2], [2, 3], [3, 4]],
];

for (const t of tests) {
  console.log(JSON.stringify(t), minMeetingRooms(t));
}
