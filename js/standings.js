function calculateStandings(poolId){
  const pool=getPool(poolId); if(!pool)return [];
  const teams=pool.teamIds.map(getTeam).filter(Boolean);
  const rows=teams.map(t=>({team:t,played:0,wins:0,draws:0,losses:0,gf:0,ga:0,gd:0,points:0,penaltyWins:0,penaltyLosses:0}));
  const byId=new Map(rows.map(r=>[r.team.id,r]));
  getPoolFixtures(poolId).filter(f=>f.status==="completed"&&Number.isInteger(Number(f.homeScore))&&Number.isInteger(Number(f.awayScore))).forEach(f=>{
    const h=byId.get(f.homeTeamId),a=byId.get(f.awayTeamId);if(!h||!a)return;
    const hs=Number(f.homeScore),as=Number(f.awayScore);
    h.played++;a.played++;h.gf+=hs;h.ga+=as;a.gf+=as;a.ga+=hs;
    const validPenalties=f.penalties&&Number.isInteger(Number(f.penalties.home))&&Number.isInteger(Number(f.penalties.away))&&Number(f.penalties.home)!==Number(f.penalties.away)&&hs===as;
    if(validPenalties){
      if(Number(f.penalties.home)>Number(f.penalties.away)){h.penaltyWins++;a.penaltyLosses++;}
      else{a.penaltyWins++;h.penaltyLosses++;}
    }
    if(hs>as){h.wins++;a.losses++;h.points+=Number(DB.settings?.pointsWin??3);}
    else if(hs<as){a.wins++;h.losses++;a.points+=Number(DB.settings?.pointsWin??3);}
    else{h.draws++;a.draws++;h.points+=Number(DB.settings?.pointsDraw??1);a.points+=Number(DB.settings?.pointsDraw??1);}
  });
  rows.forEach(r=>r.gd=r.gf-r.ga);
  return rows.sort((a,b)=>b.points-a.points||b.gd-a.gd||b.gf-a.gf||a.team.name.localeCompare(b.team.name));
}
