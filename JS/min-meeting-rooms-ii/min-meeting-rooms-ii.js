function minMeetingRooms(intervals) {
  let best = 0;
  for (const [s] of intervals) {
    let count = 0;
    for (const [a, b] of intervals) {
      if (a <= s && s < b) count++;
    }
    best = Math.max(best, count);
  }
  return best;
}

console.log(minMeetingRooms([[0, 30], [5, 10], [15, 20]]));
console.log(minMeetingRooms([[7, 10], [2, 4]]));
