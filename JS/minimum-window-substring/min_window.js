function minWindow(s, t) {
  let best = ''
  for (let i = 0; i < s.length; i++) {
    for (let j = i + t.length; j <= s.length; j++) {
      const sub = s.slice(i, j)
      if (covers(sub, t) && (best === '' || sub.length < best.length)) {
        best = sub
      }
    }
  }
  return best
}

function covers(sub, t) {
  const counts = {}
  for (const ch of sub) counts[ch] = (counts[ch] || 0) + 1
  for (const ch of t) {
    if (!counts[ch]) return false
    counts[ch]--
  }
  return true
}

console.log(minWindow('ADOBECODEBANC', 'ABC'))
