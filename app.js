const activities = [
  { band: "Grades 1–3", name: "Colour Corners", time: "15 minutes", gear: "4 coloured papers",
    steps: ["Put one colour in each corner of a clear space.", "Show the class how to move without bumping.", "Call a colour and a movement, such as walk, hop or tiptoe.", "Everyone moves to that corner and waits.", "Let a different group choose the next movement."],
    ability: ["Point to or call out the colour instead of moving to it.", "Show colour cards for learners who cannot hear the call.", "Pair with a buddy for guidance."],
    fitness: ["Easier: walk and use a smaller space.", "Harder: skip or hop between corners."] },
  { band: "Grades 4–6", name: "Team Pass Challenge", time: "20 minutes", gear: "1 soft ball per group",
    steps: ["Warm up with arm circles and marching.", "Stand in circles of 6 to 8.", "Pass the ball so that everyone gets a turn.", "Count the group's passes together.", "Talk about one change, then try again."],
    ability: ["Roll the ball or pass while seated.", "Use a bigger, brighter or bell ball.", "Take the role of caller or counter."],
    fitness: ["Easier: stand closer and pass slowly.", "Harder: step to a new spot after passing."] },
  { band: "Grades 7–10", name: "Choice Circuit", time: "25 minutes", gear: "Chairs, cones or bags",
    steps: ["Warm up for 5 minutes.", "Set up stations: balance, step, wall push and target throw.", "Each group picks a starting station.", "Work for 40 seconds, then rest for 20 seconds.", "Rotate, then cool down and stretch."],
    ability: ["Do any station seated or with a support.", "Use picture cards beside spoken instructions.", "Choose timekeeper or coach as an active role."],
    fitness: ["Easier: 20 seconds of work, longer rest.", "Harder: add a second round at a steady pace."] }
];
const $ = id => document.getElementById(id);
let band = activities[0].band;
const records = [{ activity: "Team Pass Challenge", cls: "Class B", part: "Most joined", seen: ["Effort", "Teamwork"], note: "Simulated: groups encouraged each other." }];

function el(tag, text) { const e = document.createElement(tag); if (text) e.textContent = text; return e; }
function listOf(tag, items) { const l = el(tag); items.forEach(i => l.append(el("li", i))); return l; }

function showDetail(a) {
  $("detail").replaceChildren(
    el("h2", a.name), el("p", `${a.band}. ${a.time}. You need: ${a.gear}.`),
    el("h3", "Steps"), listOf("ol", a.steps),
    el("h3", "Ability adaptations"), listOf("ul", a.ability),
    el("h3", "Fitness adaptations"), listOf("ul", a.fitness),
    el("p", "Safety: check the space first. Anyone can rest or stop at any time.")
  );
  $("activity").value = a.name;
}
function showBand() {
  [...$("bands").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === band));
  const found = activities.filter(a => a.band === band);
  $("list").replaceChildren(...found.map(a => {
    const li = el("li"), b = el("button", a.name);
    b.type = "button"; b.onclick = () => showDetail(a); li.append(b); return li;
  }));
  showDetail(found[0]);
}
function showRecords() {
  $("records").replaceChildren(...records.map(r =>
    el("li", `${r.cls}, ${r.activity}. ${r.part}. Noticed: ${r.seen.join(", ")}. ${r.note}`)));
}
activities.forEach(a => {
  const b = el("button", a.band);
  b.type = "button"; b.onclick = () => { band = a.band; showBand(); };
  $("bands").append(b);
  $("activity").append(el("option", a.name));
});
$("form").onsubmit = e => {
  e.preventDefault();
  const seen = [...document.querySelectorAll("[name=seen]:checked")].map(c => c.value);
  if (!seen.length) { $("msg").textContent = "Tick effort, improvement or teamwork, then save."; return; }
  records.unshift({ activity: $("activity").value, cls: $("cls").value, part: $("part").value, seen, note: $("note").value.trim() });
  e.target.reset(); showBand(); showRecords();
  $("msg").textContent = "Entry saved until the page is closed.";
};
showBand(); showRecords();
