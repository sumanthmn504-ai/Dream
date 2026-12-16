# Sports Connect – Database Plan

## Proposed tables

| Table | Core fields | Relationships |
|---|---|---|
| schools | id, name, district, grade_range, created_at | Parent of equipment and participation records |
| users | id, display_name, school_id, role_id | Belongs to a school and role |
| roles | id, name, permissions | Referenced by users |
| activities | id, title, grade_range, category, objective, duration, players, equipment, safety | Has many adaptations |
| activity_adaptations | id, activity_id, type, instructions | Belongs to activities |
| videos | id, title, grades, category, duration, official_channel_url, status | Standalone |
| teacher_profiles | id, name, qualification, experience, sports, grades, district, languages, availability, certifications, linkedin_url, verification_status | Referenced by enquiries |
| teacher_enquiries | id, school_id, profile_id, message, status | Belongs to school and profile |
| equipment_inventory | id, school_id, equipment_name, quantity, condition | Belongs to school |
| equipment_requests | id, school_id, item, quantity, priority, status, sponsor_id | Belongs to school |
| donations | id, donor_name, category, description, status | May fund equipment requests |
| equity_assessments | id, school_id, assessment_date, gender, grade, playground_access, notes | Belongs to school |
| participation_records | id, school_id, grade, gender, activity_id, effort_score, recorded_at | Belongs to school and activity |
| anonymous_feedback | id, barriers, activity_choice, suggestion, submitted_at | No user_id or identifiable fields |
| wellbeing_modules | id, title, topic, grade_range, explanation, activity, guidance, reflection | Standalone |
| community_partners | id, name, focus_area, website, support, category, verification_status | Standalone |
| sponsors | id, name, category, offer, verification_status | Can match equipment requests |
| scholarships | id, name, organisation, description, eligibility, benefits, application_url, deadline | Standalone |
| events | id, title, date, audience, category, description | Standalone |
| progress_reports | id, school_id, period, summary, follow_up_actions | Belongs to school |

## Access control

- Public users may read published activities, resources and community pages.
- Students may submit anonymous feedback and vote; no identity record is created.
- Teachers may read aggregate school feedback and manage lesson planning.
- School leaders may view their school's aggregate dashboard and create requests.
- Admins may manage published records and demos.
- Use row-level security in Supabase so school leaders only read their assigned school.
- LinkedIn URLs and profile claims require explicit permission and verification.

## Anonymous feedback privacy

- Do not store names, student IDs, emails, phone numbers or device identifiers.
- Store only selected themes, optional suggested text and coarse submission time.
- Apply minimum-cohort thresholds before displaying results.
- Separate raw submission storage from aggregate reporting when a real backend exists.
- Add moderation and retention limits before production use.

## Future migration plan

1. Replace LocalStorage collections with typed Supabase repositories.
2. Add authentication and role claims.
3. Enable row-level security and separate public and private tables.
4. Seed Supabase with the JSON data currently used by this demo.
5. Store and aggregate feedback through server-side RPC or Edge Functions.
6. Add audit logs for admin changes and verified profile updates.
7. Enable backups, retention controls and incident-response procedures.

## Authentication and sponsor records

The prototype demo session is held in `sessionStorage` and is not secure authentication. A future backend should:

- Store only password hashes managed by a trusted authentication provider.
- Assign only Student or Teacher application roles.
- Protect Teacher Portal routes on both the client and server.
- Keep the School Head Dashboard within the Teacher role rather than creating a third role.
- Keep anonymous feedback separate from users and student identities.

The prospective sponsor collection should include `Decathlon India`, `Tata Trusts` and `Infosys Foundation` with public official URLs and prospect status. Dream a Dream should remain outside the prospective sponsor list unless a formal agreement exists.

