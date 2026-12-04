/* LocalStorage data layer. Demo-only: not secure for production authentication. */
const DB_KEY = "touchline_football_pools_v1";
const DEMO_ADMIN = { id: "admin_default", username: "Kocharez", password: "admin123", role: "superadmin" };

function uid(prefix="id"){ return prefix + "_" + Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4); }
function seedData(){
  const teams = [
    ["Arsenal","ARS"],["Chelsea","CHE"],["Liverpool","LIV"],["Manchester City","MCI"],
    ["Manchester United","MUN"],["Tottenham Hotspur","TOT"],["Newcastle United","NEW"],["Aston Villa","AVL"]
  ].map(([name,short])=>({id:uid("team"),name,short,logo:"",createdAt:new Date().toISOString()}));
  const pool = {id:uid("pool"),name:"Premier League Pool",season:"2026/2027",description:"Sample league pool. Add teams and manage fixtures from the admin dashboard.",status:"active",teamIds:teams.map(t=>t.id),createdAt:new Date().toISOString()};
  const fixtures = [
    [0,1,2,1,"completed",-5], [2,3,1,1,"completed",-3], [4,5,0,0,"completed",-2],
    [6,7,null,null,"scheduled",2], [0,2,null,null,"scheduled",4], [3,4,null,null,"scheduled",6]
  ].map(([h,a,hs,as,status,offset])=>({id:uid("match"),poolId:pool.id,homeTeamId:teams[h].id,awayTeamId:teams[a].id,homeScore:hs,awayScore:as,status,date:new Date(Date.now()+offset*86400000).toISOString().slice(0,16),venue:"",createdAt:new Date().toISOString()}));
  return {pools:[pool],teams,fixtures,participants:[],gallery:[],accounts:[{...DEMO_ADMIN,createdAt:new Date().toISOString()}],settings:{pointsWin:3,pointsDraw:1,tiebreakers:["points","gd","gf"]},updatedAt:new Date().toISOString()};
}
function loadDB(){
  try { const raw=localStorage.getItem(DB_KEY); if(!raw){const data=seedData();saveDB(data);return data;} const parsed=JSON.parse(raw),defaults=seedData(),accounts=Array.isArray(parsed.accounts)?parsed.accounts.filter(a=>a&&typeof a==="object"):[],teams=Array.isArray(parsed.teams)?parsed.teams.map(team=>({...team,members:Array.isArray(team.members)?team.members:[]})):defaults.teams;let root=accounts.find(a=>a.id===DEMO_ADMIN.id)||accounts.find(a=>String(a.username||"").toLowerCase()===DEMO_ADMIN.username.toLowerCase());if(!root){root={...DEMO_ADMIN,createdAt:new Date().toISOString()};accounts.unshift(root);}else Object.assign(root,{role:DEMO_ADMIN.role,username:["admin","super admin"].includes(String(root.username||"").trim().toLowerCase())?DEMO_ADMIN.username:typeof root.username==="string"&&root.username.trim()?root.username:DEMO_ADMIN.username,password:typeof root.password==="string"&&root.password?root.password:DEMO_ADMIN.password,createdAt:root.createdAt||new Date().toISOString()});return {...defaults,...parsed,teams,participants:Array.isArray(parsed.participants)?parsed.participants:[],gallery:Array.isArray(parsed.gallery)?parsed.gallery:[],accounts}; }
  catch(e){console.error("Could not read saved data",e);return seedData();}
}
function saveDB(data){data.updatedAt=new Date().toISOString();localStorage.setItem(DB_KEY,JSON.stringify(data));window.dispatchEvent(new CustomEvent("db-updated"));}
function resetDB(){const data=seedData();saveDB(data);return data;}
let DB=loadDB();
function refreshDB(){DB=loadDB();return DB;}
function persist(){saveDB(DB);}
function getTeam(id){return DB.teams.find(t=>t.id===id);}
function getPool(id){return DB.pools.find(p=>p.id===id);}
function getPoolFixtures(poolId){return DB.fixtures.filter(f=>f.poolId===poolId);}
