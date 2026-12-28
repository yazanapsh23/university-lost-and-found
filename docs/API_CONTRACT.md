# API Contract — Frontend / Backend Integration

- Request and response JSON fields use camelCase.
- PostgreSQL columns use snake_case.
- Local API base URL: http://localhost:3000/api.

## Authentication
### POST /auth/login
Request: {"email":"student@example.edu","password":"your-demo-password"}
Response: {"token":"JWT_TOKEN","user":{"id":"UUID","name":"Demo Student","role":"STUDENT"}}
Protected endpoints require Authorization: Bearer JWT_TOKEN.

## Categories
### GET /reports/categories
Returns categoryId and categoryName values.

## Browse and search
### GET /reports?q=backpack&categoryId=2&reportType=LOST&status=OPEN&limit=20&offset=0
All query parameters are optional. If status is omitted, only OPEN reports are returned.

## My reports
### GET /reports/my (authenticated)
Returns reports submitted by the signed-in user. Optional status=OPEN or RESOLVED.

## Create report
### POST /reports (authenticated)
Required JSON fields: categoryId, reportType (LOST or FOUND), itemName, description, location, itemDate (YYYY-MM-DD), contactMethod (EMAIL, PHONE, OTHER), contactValue. imageUrl is optional.

## View report details
### GET /reports/:id
Public report information only. Contact details are excluded.

## Contact reporter
### GET /reports/:id/contact (authenticated)
Returns contactMethod and contactValue.

## Update status
### PATCH /reports/:id/status (owner or administrator)
Request: {"status":"RESOLVED"}; allowed values OPEN and RESOLVED.

## Administrator management
- PATCH /reports/:id — administrator only.
- DELETE /reports/:id — administrator only.

## Optional Smart Matching
### GET /reports/:id/matches
Returns up to five open reports of the opposite type, sorted by similarity. Suggestions do not verify ownership.

Errors return JSON with an error field.
