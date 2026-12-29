export const SIMULATED_DATA_LABEL = "SIMULATED / SEEDED DATA — For prototype testing only";

export const CORRECTIVE_ACTIONS = [
  {
    id: "rotate-zones",
    label: "Rotate playground zones by grade & gender",
    expectedLiftPct: 14,
  },
  {
    id: "share-equipment",
    label: "Reserve shared equipment sets for under-accessed groups",
    expectedLiftPct: 12,
  },
  {
    id: "captain-rotation",
    label: "Rotate team captain roles fairly across matches",
    expectedLiftPct: 10,
  },
];

export const INITIAL_EQUAL_ACCESS_RECORDS = [
  {
    id: "rec-g6-f",
    grade: "Grade 6",
    gender: "Girls",
    baselineAccessPct: 52,
    followupAccessPct: null,
    selectedActionId: null,
    anonymousNotes: [
      "Court B is usually taken before we finish lining up.",
    ],
    updatedAt: "2026-12-20T09:00:00Z",
  },
  {
    id: "rec-g6-m",
    grade: "Grade 6",
    gender: "Boys",
    baselineAccessPct: 78,
    followupAccessPct: null,
    selectedActionId: null,
    anonymousNotes: [],
    updatedAt: "2026-12-20T09:00:00Z",
  },
  {
    id: "rec-g7-f",
    grade: "Grade 7",
    gender: "Girls",
    baselineAccessPct: 58,
    followupAccessPct: null,
    selectedActionId: null,
    anonymousNotes: [
      "Sharing extra basketballs helped during recess.",
    ],
    updatedAt: "2026-12-20T09:00:00Z",
  },
  {
    id: "rec-g7-m",
    grade: "Grade 7",
    gender: "Boys",
    baselineAccessPct: 76,
    followupAccessPct: null,
    selectedActionId: null,
    anonymousNotes: [],
    updatedAt: "2026-12-20T09:00:00Z",
  },
];
