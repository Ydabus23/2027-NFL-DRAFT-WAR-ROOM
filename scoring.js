export const DEFAULT_SCORING = { ppr: 1.0, passTdPts: 4, tePremium: 0.5 };

export function calcMetrics(p, scoring = DEFAULT_SCORING, mode = '2026') {
  const s = mode === 'career' ? p.career : p;
  if (!s || (!s.gp && !s.passYds && !s.rushYds && !s.recYds)) {
    return { fantasyPts: null, ppg: null, totalYds: null, totalTD: null, gp: null };
  }
  const py = Number(s.passYds) || 0;
  const ptd = Number(s.passTD) || 0;
  const ints = Number(s.int) || 0;
  const ry = Number(s.rushYds) || 0;
  const rtd = Number(s.rushTD) || 0;
  const rec = Number(s.rec) || 0;
  const recy = Number(s.recYds) || 0;
  const rectd = Number(s.recTD) || 0;
  const gp = Number(s.gp) || 0;

  const recBonus = scoring.ppr + (p.pos === 'TE' ? scoring.tePremium : 0);
  const fantasyPts = (py * 0.04) + (ptd * scoring.passTdPts) - (ints * 2) +
                     (ry * 0.1) + (rtd * 6) +
                     (rec * recBonus) + (recy * 0.1) + (rectd * 6);
  return {
    fantasyPts,
    ppg: gp > 0 ? fantasyPts / gp : null,
    totalYds: py + ry + recy,
    totalTD: ptd + rtd + rectd,
    gp
  };
}
