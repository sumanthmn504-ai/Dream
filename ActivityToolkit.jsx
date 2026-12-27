import { useState } from "react";
import activities from "../data/activities.json";

const BANDS = ["Grades 1-3", "Grades 4-6", "Grades 7-10"];

export default function ActivityToolkit() {
  const [selectedBand, setSelectedBand] = useState("Grades 1-3");
  const [activeId, setActiveId] = useState(null);

  const visible = activities.filter((a) => a.gradeBand === selectedBand);
  const active = visible.find((a) => a.id === activeId) || visible[0];

  return (
    <section className="max-w-md mx-auto p-4 space-y-4">
      <header>
        <h1 className="text-xl font-bold">Activity Toolkit</h1>
        <p className="text-sm text-gray-600">
          Browse inclusive activities by grade band. Simulated sample data only.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {BANDS.map((band) => (
          <button
            key={band}
            onClick={() => { setSelectedBand(band); setActiveId(null); }}
            className={`px-3 py-2 rounded text-sm font-medium ${
              selectedBand === band ? "bg-teal-700 text-white" : "bg-gray-200"
            }`}
          >
            {band}
          </button>
        ))}
      </div>

      {active && (
        <article className="border rounded-lg p-4 bg-white space-y-3">
          <h2 className="text-lg font-semibold">{active.title}</h2>
          <div>
            <h3 className="text-sm font-semibold">Steps</h3>
            <ol className="list-decimal list-inside text-sm space-y-1">
              {active.steps.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </div>
          <div className="bg-teal-50 p-3 rounded text-sm space-y-1">
            <p><strong>Ability adaptation:</strong> {active.adaptations.ability}</p>
            <p><strong>Fitness adaptation:</strong> {active.adaptations.fitness}</p>
          </div>
        </article>
      )}
    </section>
  );
}
