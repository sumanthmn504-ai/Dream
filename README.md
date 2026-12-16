# Sports Connect - Karnataka

Frontend-only educational prototype for inclusive Physical Education.

## Run locally

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Features

- Separate Student and Teacher portals
- Sidebar navigation and mobile collapsible menu
- Demonstration-only teacher login and logout
- Protected teacher routes
- Student access without login or personal information
- Anonymous feedback and aggregate-only teacher analysis
- Menstrual health and sports nutrition lesson resources
- School Head Dashboard within the Teacher Portal
- Sponsors and partners, with Dream a Dream excluded from sponsor listings
- Hash-routed student, activity, teacher, dashboard, directory, equipment, voice, wellbeing, video and admin views
- Responsive navigation and layouts
- LocalStorage persistence for activity votes, equipment requests and anonymous feedback
- Fictional/demo labels on sample profiles, statistics and records
- External official resource and organisation links

## Demo storage

Browser LocalStorage keys:

- `sc_votes`
- `sc_requests`
- `sc_feedback`
- `sc_activities`
- `sc_videos`
- `sc_events`
- `sc_equipment`

Clear site data in the browser to reset demo changes.

## Demo teacher login

- Username: `teacher.demo`
- Password: `SportsDemo123!`

This is deliberately a demonstration account. It performs frontend-only validation and uses sessionStorage for a demo session. No real password is stored or transmitted, and the system must not be used for real authentication.

## Deployment

The site can be deployed to GitHub Pages or any static host. Upload `index.html` and add `DATABASE_PLAN.md` and `README.md` to the repository if needed. No build step or backend is required.

