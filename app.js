// Road details. Edit advisories in advisories.js
const img = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${f}.svg?width=120`;
const ROADS = [
 {id:"i10",icon:"I-10",name:"Interstate 10",nick:"Felix & Bear Bear Hwy",route:"Lego City to Santa Mooica",incidents:[]},
 {id:"i5",icon:"I-5",name:"Interstate 5",nick:"Felix & Nai Nai Hwy",route:"South Lego City through Heartlake City to the Ellie Mountains",incidents:[]},
 {id:"sr1",icon:"US%201",name:"Republic State Route 1",nick:"Felix & Mama Hwy",route:"Santa Mooica to Lego Theme Park, through Rural Bedroom County, to West Asian Town",incidents:[]},
 {id:"sr2",icon:"US%202",name:"Republic State Highway 2",nick:"Felix & Baba Hwy",route:"Santa Mooica, parallel to SR-1, north into Bedroom County to the RS border",incidents:[]},
 {id:"sr3",icon:"US%203",name:"Republic State Route 3",nick:"Felix & Ye Ye Hwy",route:"FLX Airport via Main Street, through Downtown Lego City, to Union Station",incidents:[]},
 {id:"sr4",icon:"US%204",name:"Republic State Route 4",nick:"Felix & Ayi Hwy",route:"Union Station to Asian Town, ending at a junction with SR-1",incidents:[]},
 {id:"sr5",icon:"US%205",name:"Republic State Route 5",nick:"Felix & Ellie Hwy",route:"Airport Way, the main passageway around FLX Airport",incidents:[]}
];
ROADS.forEach(r => r.incidents = ADVISORIES.filter(a => a.road === r.id));
const $ = s => document.querySelector(s);
const count = ROADS.reduce((n,r) => n + r.incidents.length, 0);
if ($("#status")) {
  const tick = () => $("#status").innerHTML = `<b>${count ? count + " active incident" + (count === 1 ? "" : "s") : "No active incidents"}</b><span>Last updated ${new Date().toLocaleString("en-US", {month:"short", day:"numeric", year:"numeric", hour:"numeric", minute:"2-digit", second:"2-digit"})}</span>`;
  tick();
  setInterval(() => Math.floor(Date.now() / (CHANGE_HOURS * 3600000)) === SLOT ? tick() : location.reload(), 1000);
}

// Homepage search
const q = $("#q");
if (q) {
  const draw = () => {
    const words = q.value.toLowerCase().replace(/\b(sr|i)[- ]?(\d+)/g, "$1$2").split(/\s+/).filter(Boolean);
    const hits = ROADS.filter(r => {
      const text = [r.id, r.name, r.nick, r.route, ...r.incidents.map(i => i.type + " " + i.place + " " + i.text)].join(" ").toLowerCase();
      return words.every(w => text.includes(w));
    });
    $("#results").innerHTML = hits.map(r => `<a href="advisories.html#${r.id}"><img src="${img(r.icon)}" alt=""><div><b>${r.name}</b><br><small>${r.incidents.length ? r.incidents.length + " active " + (r.incidents.length === 1 ? "advisory" : "advisories") : "No active incidents"}. ${r.route}</small></div></a>`).join("") || "<p class=none>No roads match. Try a road number or a place, like Union Station.</p>";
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
const setMenu = open => {
  $("#nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
  document.body.classList.toggle("locked", open);
};
$("#menu").onclick = () => setMenu(!$("#nav").classList.contains("open"));
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
addEventListener("pageshow", () => setMenu(false));
matchMedia("(min-width: 701px)").addEventListener("change", () => setMenu(false));
