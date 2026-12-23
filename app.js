// Edit road info here
const UPDATED = "Dec 23, 2026 at 9:59 AM";
const img = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${f}.svg?width=120`;
const ROADS = [
 {id:"i10",icon:"I-10",name:"Interstate 10",nick:"Felix & Bear Bear Hwy",route:"Lego City to Santa Mooica",incidents:[]},
 {id:"i5",icon:"I-5",name:"Interstate 5",nick:"Felix & Nai Nai Hwy",route:"South Lego City through Heartlake City to the Ellie Mountains",incidents:[]},
 {id:"sr1",icon:"US%201",name:"Republic State Route 1",nick:"Felix & Mama Hwy",route:"Santa Mooica to Lego Theme Park, through Rural Bedroom County, to West Asian Town",incidents:[
  {type:"advisory",place:"Santa Mooica Airport, Santa Mooica",text:"Police activity: Traffic is stopped before the airport. Major disruption alongside SR-1. Use SR-2 to head west.",updated:"Oct 16, 2026, 8:45 AM"}]},
 {id:"sr2",icon:"US%202",name:"Republic State Highway 2",nick:"Felix & Baba Hwy",route:"Santa Mooica, parallel to SR-1, north into Bedroom County to the RS border",incidents:[]},
 {id:"sr3",icon:"US%203",name:"Republic State Route 3",nick:"Felix & Ye Ye Hwy",route:"FLX Airport via Main Street, through Downtown Lego City, to Union Station",incidents:[]},
 {id:"sr4",icon:"US%204",name:"Republic State Route 4",nick:"Felix & Ayi Hwy",route:"Union Station to Asian Town, ending at a junction with SR-1",incidents:[]},
 {id:"sr5",icon:"US%205",name:"Republic State Route 5",nick:"Felix & Ellie Hwy",route:"Airport Way, the main passageway around FLX Airport",incidents:[]}
];
const $ = s => document.querySelector(s);
const root = document.documentElement;
let saved; try { saved = localStorage.getItem("theme"); } catch {}
root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("#theme").onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch {}
};
const count = ROADS.reduce((n,r) => n + r.incidents.length, 0);
if ($("#status")) $("#status").innerHTML = `<b>${count} active incident${count === 1 ? "" : "s"}</b><br>Last updated ${UPDATED}`;

// Homepage search
const q = $("#q");
if (q) {
  const draw = () => {
    const words = q.value.toLowerCase().replace(/\b(sr|i)[- ]?(\d+)/g, "$1$2").split(/\s+/).filter(Boolean);
    const hits = ROADS.filter(r => {
      const text = [r.id, r.name, r.nick, r.route, ...r.incidents.map(i => i.type + " " + i.place + " " + i.text)].join(" ").toLowerCase();
      return words.every(w => text.includes(w));
    });
    $("#results").innerHTML = hits.map(r => `<a href="advisories.html#${r.id}"><img src="${img(r.icon)}" alt=""><div><b>${r.name}</b><br><small>${r.incidents.length ? r.incidents.length + " active advisory" : "No active incidents"}. ${r.route}</small></div></a>`).join("") || "<p class=none>No roads match. Try a road number or a place, like Union Station.</p>";
  };
  q.oninput = draw; draw();
}

// Advisories page
if ($("#roads")) {
  const draw = f => {
    $("#roads").innerHTML = ROADS.filter(r => f === "all" || r.incidents.some(i => i.type === f)).map(r => `<details id="${r.id}" open><summary><img src="${img(r.icon)}" alt=""><div><strong>${r.name}</strong><span>${r.nick}</span><span>${r.route}</span></div></summary>${
      r.incidents.filter(i => f === "all" || i.type === f).map(i => `<div class=item><span class="tag ${i.type}">${i.type[0].toUpperCase() + i.type.slice(1)}</span> <b>${i.place}</b><p>${i.text}</p><small>Updated ${i.updated}</small></div>`).join("") || "<div class='item none'>No active incidents on this roadway.</div>"}</details>`).join("") || "<p class=none>Nothing of this type right now.</p>";
  };
  document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
    document.querySelectorAll(".filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    draw(b.dataset.f);
  });
  draw("all");
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

// Mobile menu
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
