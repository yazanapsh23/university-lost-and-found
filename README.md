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
- Yazan Talal Karahwaly — system design, database and backend (GitHub: [@yazanapsh23](https://github.com/yazanapsh23))
- Mohammad Bilal Nazif — UI mockups, interface requirements, frontend and assigned UML work (GitHub: [@mohammadnatheef](https://github.com/mohammadnatheef))

## Figma design
[University Lost and Found Management System — Figma](https://www.figma.com/design/k7wp7WStXdtVTzjlhLgSoN/University-Lost-and-Found-Management-System?node-id=0-1)

The design link was supplied by the project team. Confirm instructor view access before submission.

## Repository structure
- `client/` — React pages, components, API client and responsive styles.
- `server/` — Express routes/controllers, PostgreSQL schema, demo seeding and unit tests.
- `diagrams/` — editable Graphviz source for ERD, architecture, class, activity and component diagrams.
- `docs/` — requirements baseline, API contract, data dictionary, interface requirements, traceability, test plan and submission guidance.
- `CONTRIBUTIONS.md` — contribution log template. Complete it with actual evidence.

## Run locally
1. Install Node.js 18+ and PostgreSQL.
2. Create a database, then run `psql -d lost_found -f server/db/schema.sql`.
3. Copy `server/.env.example` to `server/.env`; set DATABASE_URL, a long random JWT_SECRET, CLIENT_ORIGIN, and demo account credentials.
4. From `server/`, run `npm install`, `npm run seed:demo`, and `npm start`.
5. Copy `client/.env.example` to `client/.env`; set VITE_API_BASE_URL to `http://localhost:3000/api`.
6. From `client/`, run `npm install` and `npm run dev`.

See `docs/API_CONTRACT.md`, `docs/FRONTEND_INTEGRATION_GUIDE.md`, and `docs/SUBMISSION_GUIDE.md`.

## Verification status
The backend Smart Matching unit tests passed 3/3 in the preparation environment. GitHub Actions is configured to run backend tests and the React production build. PostgreSQL-backed integration and browser end-to-end tests still require a configured database and local demo environment. Check the Actions tab and `docs/TEST_RESULTS.md` for the latest results.

## Submission notes
The consolidated PDF report and source-code ZIP are supplied separately in the ChatGPT conversation if not attached as repository files. Add the actual Figma source URL and instructor view access. Complete the contribution log using real dates and evidence. Do not commit .env files, credentials, access tokens, or private contact details.
