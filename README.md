# University Lost and Found Management System

**Phase II — Design and Preliminary Development**  
Middle East University

## Project overview
A university web application prototype for lost/found reports, browsing and filtering, report details, authenticated contact requests, administrator management, and report status updates. Smart Matching is an optional rule-based enhancement that suggests similar open reports; it does not verify ownership.

## Technology
- React + Vite frontend
- Node.js + Express backend
- PostgreSQL database
- REST API using HTTP/HTTPS and JSON

## Team
- Yazan Talal Karahwaly — system design, database and backend
- Mohammad Bilal Nazif — UI mockups, interface requirements, frontend and assigned UML work

## Repository contents
- `docs/` — Stage 1 requirements baseline, API contract, data dictionary, interface requirements, traceability matrix, test plan, demo guide, and verification notes.
- `diagrams/` — editable Graphviz source for ERD, architecture, class, activity, and component diagrams.
- `server/db/schema.sql` — PostgreSQL schema and initial categories.
- `CONTRIBUTIONS.md` — contribution log template. Complete it with actual evidence.
- `source/University_Lost_and_Found_GitHub_Source_Bundle.zip` — full source archive (if present in the repository release/contents).

## Run locally
1. Install Node.js 18+ and PostgreSQL.
2. Create a database, then run `psql -d lost_found -f server/db/schema.sql`.
3. Copy `server/.env.example` to `server/.env`; set DATABASE_URL, a long random JWT_SECRET, CLIENT_ORIGIN, and demo account credentials.
4. From `server/`, run `npm install`, `npm run seed:demo`, and `npm start`.
5. Copy `client/.env.example` to `client/.env`; set VITE_API_BASE_URL to `http://localhost:3000/api`.
6. From `client/`, run `npm install` and `npm run dev`.

See `docs/API_CONTRACT.md`, `docs/FRONTEND_INTEGRATION_GUIDE.md`, and `docs/SUBMISSION_GUIDE.md`.

## Verification status
The backend Smart Matching unit tests passed 3/3 in the preparation environment, and source-level syntax checks passed. The React production build, live PostgreSQL integration, browser end-to-end tests, and GitHub Actions run have not yet been confirmed. See `docs/TEST_RESULTS.md`; do not describe the prototype as fully integrated until these checks pass.

## Submission notes
Add the actual Figma source URL and instructor view access. Complete the contribution log using real dates and evidence. Do not commit .env files, credentials, access tokens, or private contact details.
