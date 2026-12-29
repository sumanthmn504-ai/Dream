// All values are SIMULATED. No real student responses.
const MIN_GROUP = 5;

const THEMES = [
  { id: "judgement", choice: "I worry others will judge me", theme: "Fear of judgement", count: 7,
    action: "Teachers offer private or small-group ways to take part.", check: "Simulated: options offered in 3 of 4 observed classes." },
  { id: "equipment", choice: "There is not enough equipment", theme: "Lack of equipment", count: 6,
    action: "School lists shortages and sets up a shared equipment rota.", check: "Simulated: rota in place; shortage list still open." },
  { id: "space", choice: "A space at school feels unsafe", theme: "Unsafe space", count: 5,
    action: "Staff walk through shared spaces and add supervision at break.", check: null },
  { id: "periods", choice: "I feel discomfort during periods", theme: "Discomfort during periods", count: 2,
    action: "A trained teacher reviews rest, washroom and supply access.", check: null }
];

// Replace this with the data from your team's first journey.
const FIRST_JOURNEY = {
  title: "Journey 1: Equity check (example)",
  problem: "Simulated: some students get fewer turns with learning tools.",
  action: "School introduces a turn-taking schedule.",
  check: "Simulated: schedule displayed in 2 of 3 rooms."
};
