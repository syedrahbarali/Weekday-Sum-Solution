// solution.js
function solution(D) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // 1) Sum values by weekday
  const sums = new Array(7).fill(0);
  const present = new Array(7).fill(false);

  for (const dateStr in D) {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) continue; // ignore bad dates just in case
    // Map JS getDay(): Sun=0..Sat=6  ==> Mon=0..Sun=6
    const idx = (d.getDay() + 6) % 7;
    sums[idx] += D[dateStr];
    present[idx] = true;
  }

  // 2) If some weekdays are missing, linearly interpolate on a circular week
  const knownIdxs = [];
  for (let i = 0; i < 7; i++) if (present[i]) knownIdxs.push(i);

  // Assumption from prompt: at least Mon and Sun exist → so at least 2 known
  if (knownIdxs.length >= 2) {
    for (let k = 0; k < knownIdxs.length; k++) {
      const L = knownIdxs[k];
      const R = knownIdxs[(k + 1) % knownIdxs.length];
      const dist = (R - L + 7) % 7; // forward circular distance
      if (dist <= 1) continue;      // adjacent or same → nothing to fill

      const step = (sums[R] - sums[L]) / dist;
      for (let j = 1; j < dist; j++) {
        const idx = (L + j) % 7;
        if (!present[idx]) {
          sums[idx] = Math.round(sums[L] + step * j);
          present[idx] = true;
        }
      }
    }
  }

  // 3) Build result object in Mon..Sun order
  const out = {};
  for (let i = 0; i < 7; i++) out[days[i]] = sums[i];
  return out;
}

module.exports = solution;
