# Preliminary Prototype Test Plan

| Test ID | Requirement | Action | Expected Result | Actual Result |
|---|---|---|---|---|
| T-01 | FR-01 | Submit LOST report as student | 201; report saved and browsable | Pending team run |
| T-02 | FR-02 | Submit FOUND report | 201; report saved and browsable | Pending team run |
| T-03 | FR-03 | Open Browse Items | OPEN reports listed newest first | Pending team run |
| T-04 | FR-04 | Search and filter | Results match query and filters | Pending team run |
| T-05 | FR-05 | Open report details | Details and optional image displayed | Pending team run |
| T-06 | FR-06/NFR-03 | Request contact while signed in | Contact returned only via authenticated endpoint | Pending team run |
| T-07 | FR-07 | Try admin edit/delete as student and admin | Student denied; admin permitted | Pending team run |
| T-08 | FR-08 | Owner and non-owner update status | Owner succeeds; non-owner denied | Pending team run |
| T-09 | PE-01 | Create similar LOST and FOUND reports | Opposite OPEN reports ranked; resolved excluded | Pending team run |
| T-10 | NFR-05 | Open pages at desktop and mobile sizes | Layout remains usable | Pending team run |

Automated preparation checks: backend syntax and Smart Matching unit tests (3/3) passed. PostgreSQL integration, production build and browser tests are pending. Record actual evidence before changing any pending result to Pass.
