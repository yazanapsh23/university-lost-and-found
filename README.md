# University Lost and Found Management System

Phase II — Design and Preliminary Development  
Middle East University

## Project overview
A university web application prototype that supports lost/found reports, browsing, searching and filtering, report details, contacting a reporter through an authenticated endpoint, administrator report management, and status updates. The optional Smart Matching enhancement suggests related open reports; it does not verify ownership.

## Technology stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL
- Communication: REST API + JSON

## Team
- Yazan Talal Karahwaly — system design, database, backend
- Mohammad Bilal Nazif — UI mockups, interface requirements, Activity/Component diagrams, frontend

## Repository contents
- `source/University_Lost_and_Found_GitHub_Source_Bundle.zip` — complete text-source bundle (React, Express, SQL schema, documentation, editable diagram sources, and GitHub workflows).
- `docs/Phase_II_Report.pdf` — consolidated Phase II report.
- `CONTRIBUTIONS.md` — contribution log template. Complete it with real dates and commit evidence only.

## Run locally
Extract the source bundle, then follow the root README.md and the setup instructions in `server/README.md` and `client/README.md`.

In short:
1. Install Node.js 18+ and PostgreSQL.
2. Create a PostgreSQL database and run `server/db/schema.sql`.
3. Copy `server/.env.example` to `server/.env`; configure DATABASE_URL, JWT_SECRET, CLIENT_ORIGIN, and demo account credentials.
4. In `server/`, run `npm install`, `npm run seed:demo`, then `npm start`.
5. In `client/`, copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.

## Verification status
- Backend built-in unit tests: 3/3 passed (Smart Matching service).
- JavaScript syntax checks passed in the project preparation environment.
- A PostgreSQL-backed end-to-end test and React production build were not completed in that environment. Run the setup and verification instructions before presenting the prototype as fully working.

## Important
Do not commit real `.env` files, passwords, tokens, database credentials, or personal contact details. Complete the Figma URL and contribution evidence before final submission.
