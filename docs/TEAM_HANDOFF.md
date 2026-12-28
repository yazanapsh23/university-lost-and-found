# Team Handoff — Phase II

## Shared links
- GitHub repository: https://github.com/yazanapsh23/university-lost-and-found
- Figma design: https://www.figma.com/design/k7wp7WStXdtVTzjlhLgSoN/University-Lost-and-Found-Management-System?node-id=0-1
- Yazan GitHub: https://github.com/yazanapsh23
- Mohammad GitHub: https://github.com/mohammadnatheef

## Responsibilities
- Yazan: system design, PostgreSQL schema, ERD, Data Dictionary, Class and Sequence diagrams, Express backend, API contract, matching service.
- Mohammad: Figma mockups, interface requirements, Activity and Component diagrams, React frontend.
- Both: frontend/backend integration, final testing, Traceability Matrix review, Contribution Log, final report review.

## Integration
React communicates with Express using REST/JSON. React must not connect directly to PostgreSQL. JSON fields use camelCase; PostgreSQL columns use snake_case. Protected requests use a bearer token. See docs/API_CONTRACT.md.

## Final technical checks
Run PostgreSQL-backed API tests and browser end-to-end tests locally before claiming full integration.
