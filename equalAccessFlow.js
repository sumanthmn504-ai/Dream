import { CORRECTIVE_ACTIONS } from "./equalAccessSeed.js";

export function computeGapSummary(records) {
  const byGrade = new Map();

  for (const r of records) {
    const entry = byGrade.get(r.grade) || { grade: r.grade, groups: [] };
    entry.groups.push(r);
    byGrade.set(r.grade, entry);
  }

  return Array.from(byGrade.values()).map((entry) => {
    const values = entry.groups.map((g) => g.baselineAccessPct);
    const maxVal = Math.max(...values);
    const minVal = Math.min(...values);
    return {
      grade: entry.grade,
      gapPct: Math.max(0, maxVal - minVal),
      groups: entry.groups,
    };
  });
}

export function sanitizeAnonymousNote(rawText) {
  if (typeof rawText !== "string") return "";
  return rawText
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

export function recordCorrectiveAction(records, { grade, actionId, anonymousNote }) {
  const action = CORRECTIVE_ACTIONS.find((a) => a.id === actionId);
  if (!action) throw new Error("Please select a valid corrective action.");

  const cleanNote = sanitizeAnonymousNote(anonymousNote);

  return records.map((rec) => {
    if (rec.grade !== grade) return rec;

    const isUnderAccessed = rec.baselineAccessPct < 70;
    const simulatedFollowup = isUnderAccessed
      ? Math.min(95, rec.baselineAccessPct + action.expectedLiftPct)
      : Math.max(65, rec.baselineAccessPct - 4);

    return {
      ...rec,
      selectedActionId: action.id,
      followupAccessPct: simulatedFollowup,
      anonymousNotes: cleanNote ? [...rec.anonymousNotes, cleanNote] : rec.anonymousNotes,
      updatedAt: new Date().toISOString(),
    };
  });
}
