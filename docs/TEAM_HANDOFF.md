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

## Integration contract
- React communicates with Express using HTTP/HTTPS and JSON.
- React must not connect directly to PostgreSQL.
- API base URL is configured using VITE_API_BASE_URL.
- JSON request/response fields use camelCase; PostgreSQL fields use snake_case.
- Protected requests use Authorization: Bearer JWT.
- See docs/API_CONTRACT.md.

## Collaborator access
The current GitHub integration does not expose a permission to invite new repository collaborators. The repository owner should add GitHub user `mohammadnatheef` manually under:
Settings → Collaborators → Add people.
Until the invitation is sent and accepted, do not describe Mohammad as an accepted repository collaborator.

## Figma
The original Figma link is included above. Confirm the sharing setting allows the instructor to view the design. The Figma connector is not yet connected in ChatGPT, so the file itself has not been inspected directly here.

## Before submission
- Add the actual Figma link to the course submission.
- Complete CONTRIBUTIONS.md with true dates, actual tasks and evidence links.
- Check Figma instructor access.
- Run PostgreSQL-backed API tests and browser end-to-end workflow.
- Review GitHub Actions; the latest known frontend build and backend unit-test runs passed.