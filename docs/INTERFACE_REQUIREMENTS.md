# Interface Requirements

Project: University Lost and Found Management System  
Phase: II — Design and Preliminary Development

## User interface
- Navigation to Home, Browse Items, Report Item, My Reports, and Smart Matches.
- Browse reports with keyword search and category/report-type filters.
- Report form collects item name, description, category, location, date, report type, contact method and contact value. Image URL is optional in the prototype.
- Item Details shows report information. Contact details are requested through an authenticated endpoint.
- My Reports lists the signed-in user's reports and allows the owner to mark a report resolved.
- Loading, empty, validation-error and success states should be understandable.
- Layout should support common desktop, laptop and mobile browser sizes.

## Software interfaces
- Frontend: React with Vite.
- Backend: Node.js with Express.
- Database: PostgreSQL.
- Frontend communicates with Express using REST-style HTTP and JSON.
- Browser must not connect directly to PostgreSQL.
- Protected requests include a bearer token.
- Backend uses parameterized SQL queries.

## Hardware interfaces
Users access the website through a modern browser on a desktop, laptop or smartphone. No dedicated peripheral is required. The prototype references optional item images by URL.

## Communication interfaces
- HTTP during local development; HTTPS when deployed.
- JSON request/response bodies.
- CORS restricted to the known frontend origin.
- Database connection remains server-side through DATABASE_URL.
- Errors return JSON with an error field and appropriate status.
