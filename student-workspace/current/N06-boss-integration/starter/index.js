/**
 * CodeQuest 2.3 - N06 Boss Integration
 */

/**
 * Transforme données brutes en scoreboard trié
 * Input: [{ name: 'Alice', score: 100, bonus: 20 }, ...]
 * Output: [{ rank: 1, name: 'Alice', total: 120 }, ...]
 */
function generateScoreboard(players) {
  // TODO: Intégrer tous les concepts
  // 1. Calculer total = score + bonus
  // 2. Trier par total décroissant  
  // 3. Ajouter rank (1, 2, 3...)
  // 4. Format final { rank, name, total }
  return players
    .map(p => ({ name: p.name, total: p.score + p.bonus }))
    .sort((a, b) => b.total - a.total)
    .map((p, i) => ({ rank: i + 1, name: p.name, total: p.total }));
}

module.exports = { generateScoreboard };


