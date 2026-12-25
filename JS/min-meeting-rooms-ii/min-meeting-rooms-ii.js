function minMeetingRooms(intervals) {
  const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
  const ends = intervals.map(i => i[1]).sort((a, b) => a - b);
  let rooms = 0;
  let j = 0;
  for (let i = 0; i < starts.length; i++) {
    if (starts[i] >= ends[j]) {
      j++;
    } else {
      rooms++;
    }
  }
  return rooms;
}

console.log(minMeetingRooms([[0, 30], [5, 10], [15, 20]]));
console.log(minMeetingRooms([[7, 10], [2, 4]]));
console.log(minMeetingRooms([]));
