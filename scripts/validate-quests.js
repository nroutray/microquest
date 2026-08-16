const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'quests.ts'), 'utf8');
const body = src.slice(src.indexOf('export const QUESTS'), src.indexOf('export const QUESTS_BY_ID'));

const quests = [...body.matchAll(/\{\s*id:\s*'([^']+)',\s*category:\s*'([^']+)',\s*title:\s*(?:'([^']*)'|"([^"]*)"),[\s\S]*?tier:\s*(\d),\s*stat:\s*'([^']+)',\s*statGain:\s*(\d+),\s*xp:\s*(\d+),\s*seconds:\s*(\d+)/g)
].map((m) => ({
  id: m[1],
  category: m[2],
  title: m[3] ?? m[4],
  tier: Number(m[5]),
  stat: m[6],
  statGain: Number(m[7]),
  xp: Number(m[8]),
  seconds: Number(m[9]),
}));

const CATEGORIES = ['fitness', 'fatloss', 'productivity', 'developer', 'career'];
const STATS = ['strength', 'wellness', 'discipline', 'knowledge', 'career'];

const problems = [];

const seenIds = new Map();
const seenTitles = new Map();
for (const q of quests) {
  if (seenIds.has(q.id)) problems.push(`duplicate id: ${q.id}`);
  seenIds.set(q.id, true);
  const key = `${q.category}:${q.title.toLowerCase()}`;
  if (seenTitles.has(key)) problems.push(`duplicate title in ${q.category}: ${q.title}`);
  seenTitles.set(key, true);

  if (!CATEGORIES.includes(q.category)) problems.push(`bad category on ${q.id}: ${q.category}`);
  if (!STATS.includes(q.stat)) problems.push(`bad stat on ${q.id}: ${q.stat}`);
  if (![1, 2, 3].includes(q.tier)) problems.push(`bad tier on ${q.id}: ${q.tier}`);
  if (q.xp < 5 || q.xp > 40) problems.push(`odd xp on ${q.id}: ${q.xp}`);
  if (q.statGain < 1 || q.statGain > 5) problems.push(`odd statGain on ${q.id}: ${q.statGain}`);
  if (q.seconds < 15 || q.seconds > 1800) problems.push(`odd seconds on ${q.id}: ${q.seconds}`);
}

// The adaptive picker needs every tier populated in every category, or it
// cannot lower or raise difficulty for that lane.
const table = {};
for (const c of CATEGORIES) {
  const inCat = quests.filter((q) => q.category === c);
  table[c] = {
    total: inCat.length,
    tier1: inCat.filter((q) => q.tier === 1).length,
    tier2: inCat.filter((q) => q.tier === 2).length,
    tier3: inCat.filter((q) => q.tier === 3).length,
  };
  for (const t of [1, 2, 3]) {
    if (table[c][`tier${t}`] < 3) problems.push(`${c} has only ${table[c][`tier${t}`]} tier-${t} quests`);
  }
}

console.log(`TOTAL QUESTS: ${quests.length}`);
console.table(table);
const statCounts = {};
for (const q of quests) statCounts[q.stat] = (statCounts[q.stat] ?? 0) + 1;
console.log('stat coverage:', statCounts);

if (problems.length) {
  console.log('\nPROBLEMS:');
  problems.forEach((p) => console.log(' - ' + p));
  process.exit(1);
}
console.log('\nQUEST LIBRARY OK');
