export async function fetchSleeperStandings(username, leagueIdInput = '') {
  let userId = null;
  if (username) {
    const uRes = await fetch(`https://api.sleeper.app/v1/user/${encodeURIComponent(username)}`);
    if (uRes.ok) userId = (await uRes.json())?.user_id || null;
  }
  let leagueId = leagueIdInput;
  if (!leagueId && userId) {
    const lRes = await fetch(`https://api.sleeper.app/v1/user/${userId}/leagues/nfl/2026`);
    if (lRes.ok) {
      const leagues = await lRes.json();
      if (Array.isArray(leagues) && leagues.length) leagueId = leagues[0].league_id;
    }
  }
  if (!leagueId) throw new Error('League not found');
  const [rostersRes, usersRes] = await Promise.all([
    fetch(`https://api.sleeper.app/v1/league/${leagueId}/rosters`),
    fetch(`https://api.sleeper.app/v1/league/${leagueId}/users`)
  ]);
  const rosters = rostersRes.ok ? await rostersRes.json() : [];
  const users = usersRes.ok ? await usersRes.json() : [];
  const userMap = Object.fromEntries(users.map(u => [u.user_id, u.display_name || u.username]));
  return {
    leagueId,
    standings: rosters.map(r => ({
      owner: userMap[r.owner_id] || `Roster ${r.roster_id}`,
      wins: r.settings?.wins || 0,
      losses: r.settings?.losses || 0,
      ppts: Number(((r.settings?.ppts || 0) + (r.settings?.ppts_decimal || 0) / 100).toFixed(1)),
      isMe: Boolean(userId && r.owner_id === userId)
    })).sort((a, b) => a.ppts - b.ppts)
  };
}
