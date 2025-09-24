import { describe, it, expect } from 'vitest'
import { computePoints } from './scoring'

describe('computePoints', () => {
  it('gives 3 points for exact score', () => {
    expect(computePoints(2, 1, 2, 1)).toBe(3)
  })

  it('gives 2 points for correct goal difference', () => {
    expect(computePoints(3, 2, 2, 1)).toBe(2)
  })

  it('gives 1 point for correct outcome only', () => {
    expect(computePoints(1, 0, 3, 1)).toBe(1)
  })

  it('gives 0 points for wrong prediction', () => {
    expect(computePoints(0, 1, 2, 0)).toBe(0)
  })
})
