export function runMonteCarlo(players, myPicks, iterations = 100) {
  const sorted = [...players].filter(p => p.tag !== 'DRAFTED').sort((a, b) => a.rank - b.rank);
  const pickMap = Object.fromEntries(myPicks.map(pk => [pk.overall, pk]));
  const counts = Object.fromEntries(myPicks.map(pk => [pk.label, {}]));

  for (let i = 0; i < iterations; i++) {
    const drafted = new Set();
    for (let pickNum = 1; pickNum <= 48; pickNum++) {
      const avail = sorted.filter(p => !drafted.has(p.id));
      if (!avail.length) break;
      const myPk = pickMap[pickNum];
      let chosen;
      if (myPk) {
        const nonFade = avail.filter(p => p.tag !== 'FADE');
        const pool = nonFade.length ? nonFade.slice(0, 3) : avail.slice(0, 3);
        chosen = pool.find(p => p.tag === 'TARGET') || pool[0];
        const key = `${chosen.name} (${chosen.pos})`;
        counts[myPk.label][key] = (counts[myPk.label][key] || 0) + 1;
      } else {
        const pool = avail.slice(0, Math.min(3, avail.length));
        const r = Math.random();
        chosen = r < 0.55 ? pool[0] : (r < 0.85 && pool[1] ? pool[1] : (pool[2] || pool[0]));
      }
      drafted.add(chosen.id);
    }
  }
  return counts;
}
