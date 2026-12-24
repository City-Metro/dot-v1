// ===== MANUAL ADVISORIES (edit these) =====
// road: i10, i5, sr1, sr2, sr3, sr4, sr5   type: closure, construction, accident, advisory
const MANUAL = [
  // {road:"sr1", type:"construction", place:"Santa Mooica", text:"Right lane closed for paving.", updated:"Dec 24, 2026, 8:00 AM"},
];

// ===== RANDOM ADVISORIES =====
const MIN_RANDOM = 1;      // at least this many, so the page is never empty
const MAX_RANDOM = 3;      // total across all roads, 0 turns them off
const CHANGE_HOURS = 6;    // how often the random set changes

// [road, type, place, text]
const POOL = [
  ["i10","advisory","Death Star City Pass","Wind advisory: Strong gusts. High-profile vehicles use caution."],
  ["i10","construction","Downtown Lego City","Roadwork: Right lane closed. Expect delays."],
  ["i5","advisory","Ellie Mountains","Fog advisory: Low visibility. Slow down and use headlights."],
  ["i5","construction","Heartlake City","Bridge work: Lanes are narrowed through the work zone."],
  ["sr1","construction","Santa Mooica","Paving work: One lane open in each direction."],
  ["sr1","advisory","Rural Bedroom County","Wind advisory: Gusty crosswinds. Keep a firm grip on the wheel."],
  ["sr2","advisory","Bedroom County","Rain advisory: Wet pavement and ponding. Allow extra stopping distance."],
  ["sr2","construction","Near the RS border","Shoulder repairs: Watch for crews and equipment."],
  ["sr3","construction","Main Street, Downtown Lego City","Utility work: Intermittent lane closures."],
  ["sr4","construction","Asian Town","Signal work near the SR-1 junction. Expect short delays."],
  ["sr5","construction","Airport Way, FLX Airport","Curbside improvements: Allow extra time to reach terminals."]
];

// Same seed for everyone in a time window, so all pages match
const SLOT = Math.floor(Date.now() / (CHANGE_HOURS * 3600000));
let seed = SLOT;
const rand = () => {
  let t = seed += 0x6D2B79F5;
  t = Math.imul(t ^ t >>> 15, t | 1);
  t ^= t + Math.imul(t ^ t >>> 7, t | 61);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const since = new Date(SLOT * CHANGE_HOURS * 3600000).toLocaleString("en-US", {month:"short", day:"numeric", year:"numeric", hour:"numeric", minute:"2-digit"});
const pool = [...POOL], random = [];
const wanted = Math.min(MAX_RANDOM, MIN_RANDOM + Math.floor(rand() * (MAX_RANDOM - MIN_RANDOM + 1)));
while (random.length < wanted && pool.length) {
  const [road, type, place, text] = pool.splice(Math.floor(rand() * pool.length), 1)[0];
  if (MANUAL.concat(random).some(a => a.road === road)) continue; // one per road
  random.push({road, type, place, text, updated: since});
}
const ADVISORIES = MANUAL.concat(random);
