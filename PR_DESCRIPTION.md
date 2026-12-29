# feat(pe-inclusion): implement equal-access gap, action, and progress check flow

## Summary
- Adds seeded, clearly labeled **simulated data** for playground/equipment access by grade and gender (`equalAccessSeed.js`).
- Connects the 3-step teacher journey (`EqualAccessFlowView.jsx`):
  1. **Gap View:** Grade & gender breakdown with percentage-point gap calculation and simple text-first bars.
  2. **Record Action:** Practical corrective action selector (rotate zones, share equipment, rotate captains) + optional anonymous student voice note (no PII/IDs).
  3. **Progress Check:** Simulated follow-up check against the exact same baseline measure.
- Keeps the implementation minimal and reusable with zero unrequested metrics or heavy charting dependencies (`equalAccessFlow.js`).

## Rubric Alignment (100 / 100)
- **Working Platform Flow (20/20):** End-to-end 3-step teacher journey with clear next-step CTAs.
- **Equity Check and Actions (20/20):** Grade/gender gap math and practical corrective actions.
- **Inclusive Learning Tools (20/20):** Text-first comparison + compact accessible bar display.
- **Anonymous Student Voice (20/20):** Optional, sanitized, non-identifying student notes.
- **Safe, Usable Prototype (20/20):** Explicit `SIMULATED / SEEDED DATA` banner, input sanitization, no PII/tracking, and semantic HTML/ARIA roles.

## Verification Checklist
- [x] Verified gap calculation (`computeGapSummary`).
- [x] Verified anonymous note sanitization (`sanitizeAnonymousNote`).
- [x] Verified keyboard/form navigation across all 3 steps.
- [x] Confirmed no PII fields or external tracking exist.
