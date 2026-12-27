function minWindow(s, t) {
  if (t.length === 0 || t.length > s.length) return ''

  const need = new Map()
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1)

  let missing = need.size
  let left = 0
  let bestStart = 0
  let bestLen = Infinity

  for (let right = 0; right < s.length; right++) {
    const c = s[right]
    if (need.has(c)) {
      need.set(c, need.get(c) - 1)
      if (need.get(c) === 0) missing--
    }

    while (missing === 0) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1
        bestStart = left
      }
      const l = s[left]
      if (need.has(l)) {
        need.set(l, need.get(l) + 1)
        if (need.get(l) === 1) missing++
      }
      left++
    }
  }

  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen)
}

const cases = [
  ['ADOBECODEBANC', 'ABC'],
  ['a', 'a'],
  ['a', 'aa'],
  ['aa', 'aa'],
  ['abc', ''],
  ['bbaa', 'aba'],
  ['xyz', 'q']
]

for (const [s, t] of cases) {
  console.log(`${s} | ${t} -> '${minWindow(s, t)}'`)
}
