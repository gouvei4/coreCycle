export function getXpForNextLevel(currentLevel: number): number {
  const base = 50;
  const growth = 10;
  return base + (currentLevel - 1) * growth;
}

export const MAX_LEVEL = 1000;

export function getTotalXpToReachLevel(targetLevel: number): number {
  let total = 0;

  for (let lvl = 1; lvl < targetLevel; lvl++) {
    total += getXpForNextLevel(lvl);
  }

  return total;
}

export const META_TOTAL_XP = getTotalXpToReachLevel(MAX_LEVEL);

export function getLevelFromTotalXp(
  totalXp: number,
  maxLevel = MAX_LEVEL
) {
  let level = 1;
  let xpRemaining = totalXp;

  while (level < maxLevel) {
    const needed = getXpForNextLevel(level);
    if (xpRemaining < needed) break;
    xpRemaining -= needed;
    level++;
  }

  const xpForNext = getXpForNextLevel(level);
  const progress =
    xpForNext > 0 ? Math.max(0, Math.min(1, xpRemaining / xpForNext)) : 0;

  return {
    level,
    xpIntoLevel: xpRemaining,
    xpForNext,
    progress,
  };
}

export function getGlobalProgress(totalXp: number): number {
  if (META_TOTAL_XP <= 0) return 0;
  return Math.max(0, Math.min(1, totalXp / META_TOTAL_XP));
}
