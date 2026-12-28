# Frontend / Backend Integration Guide

- React calls the Express API using fetch through client/src/api.js.
- Set VITE_API_BASE_URL in client/.env; local value: http://localhost:3000/api.
- Set CLIENT_ORIGIN in server/.env to the frontend origin.
- The API uses camelCase JSON; PostgreSQL uses snake_case.
- Sign-in stores a JWT access token; protected API requests send Authorization: Bearer <token>.
- The browser must never connect directly to PostgreSQL.
- Start and verify the backend at GET /api/health before testing frontend pages.
- Test login, browse, create report, details, contact, My Reports, status update and Smart Matches.
