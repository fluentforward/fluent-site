export const profitConstraintScoreMagnetUrl =
  'https://client.fluentforward.com/profit-constraint-score'

/** @deprecated Use profitConstraintScoreMagnetUrl */
export const capacityScalingRoadmapUrl = profitConstraintScoreMagnetUrl

export function isProfitConstraintScoreMagnetUrl(href: string): boolean {
  try {
    const target = new URL(href, 'https://fluentforward.com')
    const base = new URL(profitConstraintScoreMagnetUrl)
    return target.origin === base.origin && target.pathname === base.pathname
  } catch {
    return false
  }
}

/** @deprecated Use isProfitConstraintScoreMagnetUrl */
export const isCapacityScalingRoadmapMagnetUrl = isProfitConstraintScoreMagnetUrl