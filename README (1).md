# PE activity toolkit and effort record

Open `index.html` in a browser. No install needed.

## Requirements covered
| Requirement | Where |
|---|---|
| Activity list and detail view for Grades 1–3, 4–6, 7–10 | Grade buttons, activity list, detail panel (`app.js`) |
| At least one usable activity per band, with clear steps | Colour Corners, Team Pass Challenge, Choice Circuit |
| Ability and fitness adaptations | In every activity's detail view |
| Class or activity-level effort, improvement and teamwork record | "Participation and effort record" form |
| Simulated entries | One sample entry, labelled "Simulated" |
| No scores, ranking or learner comparison | No name or score fields |
| Readable on a phone | See check below |

## Phone-readability check
Automated check in headless Chromium at a 360 × 740 viewport:
- All three grade bands open their activity.
- No sideways scrolling (page width stayed 360 px).
- Saving with nothing ticked shows a message; saving with "Effort" ticked adds the entry.
- No JavaScript errors.

Styles use 17 px body text and buttons and menus at least 48 px tall.
This was not tested on a physical phone.

## Limits
Entries are kept in memory only and clear when the page is closed.
