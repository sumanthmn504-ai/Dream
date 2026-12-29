// Privacy: responses stay in memory as theme totals only.
// No storage, network calls, logs, timestamps, IDs or URL changes.
const $ = (id) => document.getElementById(id);

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function card(title, rows) {
  const box = el("article");
  const list = el("dl");
  rows.forEach(([label, value]) => {
    list.append(el("dt", label), el("dd", value || "Not checked yet", value ? "" : "empty"));
  });
  box.append(el("h3", title), list);
  return box;
}

const visible = () => THEMES.filter((t) => t.count >= MIN_GROUP);

function renderStaff() {
  $("themes").replaceChildren(...visible().map((t) =>
    card(t.theme, [["School response", t.action], ["Progress check", t.check]])));
}

function renderProgress() {
  const first = card(FIRST_JOURNEY.title, [
    ["What the problem was", FIRST_JOURNEY.problem],
    ["What the school did", FIRST_JOURNEY.action],
    ["What was checked later", FIRST_JOURNEY.check]]);
  const voice = visible().map((t) => card("Journey 2: " + t.theme + " (simulated)", [
    ["What the problem was", "Students raised: " + t.theme.toLowerCase() + "."],
    ["What the school did", "Simulated: " + t.action],
    ["What was checked later", t.check]]));
  $("journeys").replaceChildren(first, ...voice);
}

THEMES.forEach((t) => {
  const label = el("label");
  const input = el("input");
  input.type = "radio";
  input.name = "concern";
  input.value = t.id;
  input.required = true;
  label.append(input, " " + t.choice);
  $("options").append(label);
});

$("voice").addEventListener("submit", (event) => {
  event.preventDefault(); // keeps the choice out of the URL
  const chosen = new FormData(event.target).get("concern");
  THEMES.find((t) => t.id === chosen).count += 1;
  event.target.reset();
  $("status").textContent = "Concern sent. Your name was not asked or saved.";
});

document.querySelectorAll("nav button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("main section").forEach((s) => (s.hidden = s.id !== button.dataset.view));
    document.querySelectorAll("nav button").forEach((b) => b.setAttribute("aria-pressed", b === button));
    $("status").textContent = "";
    renderStaff();
    renderProgress();
  });
});
