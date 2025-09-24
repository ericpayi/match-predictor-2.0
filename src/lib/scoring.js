// src/lib/scoring.js
export function computePoints(predHome, predAway, actualHome, actualAway) {
  if (predHome === actualHome && predAway === actualAway) {
    return 3 // exact score
  }

  const predDiff = predHome - predAway
  const actualDiff = actualHome - actualAway

  if (predDiff === actualDiff) {
    return 2 // correct goal difference
  }

  if ((predDiff > 0 && actualDiff > 0) ||
      (predDiff < 0 && actualDiff < 0) ||
      (predDiff === 0 && actualDiff === 0)) {
    return 1 // correct outcome
  }

  return 0 // wrong prediction
}
