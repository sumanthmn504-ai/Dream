import { useState } from "react";

const CATEGORIES = ["Effort", "Improvement", "Teamwork"];

export default function EffortRecordForm() {
  const [activityName, setActivityName] = useState("Equal-Turn Passing Relay");
  const [category, setCategory] = useState("Teamwork");
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!note.trim()) return;
    setEntries([
      { id: Date.now(), activityName, category, note: note.trim(), date: "2026-12-27" },
      ...entries,
    ]);
    setNote("");
  }

  return (
    <section className="max-w-md mx-auto p-4 space-y-4">
      <h2 className="text-lg font-bold">Class Effort &amp; Participation Record</h2>
      <p className="text-xs text-gray-600">
        Simulated class-level entries only. No individual student names, scores, or rankings.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 border rounded-lg p-3 bg-white">
        <label className="block text-sm font-medium">
          Activity
          <input
            value={activityName}
            onChange={(e) => setActivityName(e.target.value)}
            className="w-full border rounded p-2 mt-1 text-sm"
          />
        </label>

        <label className="block text-sm font-medium">
          Recognition Type
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded p-2 mt-1 text-sm"
          >
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Class Note (no names/scores)
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Groups encouraged every teammate to take a turn."
            className="w-full border rounded p-2 mt-1 text-sm"
            rows={2}
          />
        </label>

        <button type="submit" className="w-full bg-teal-700 text-white py-2 rounded text-sm font-semibold">
          Save Simulated Entry
        </button>
      </form>

      <div className="space-y-2">
        {entries.map((entry) => (
          <div key={entry.id} className="border rounded p-3 bg-gray-50 text-sm">
            <span className="font-semibold text-teal-800">{entry.category}</span> · {entry.activityName}
            <p className="mt-1">{entry.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
