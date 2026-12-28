# Data Dictionary

Three core tables support Stage 1 requirements FR-01 to FR-08.

## Users
| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| user_id | UUID | Primary Key, generated | Unique account identifier. |
| full_name | VARCHAR(100) | NOT NULL | Display name. |
| email | VARCHAR(150) | UNIQUE, NOT NULL | Account email. |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password. |
| role | VARCHAR(10) | STUDENT or ADMIN | Access role. |
| created_at | TIMESTAMPTZ | Default current timestamp | Account creation time. |

## Categories
| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| category_id | BIGSERIAL | Primary Key | Category identifier. |
| category_name | VARCHAR(80) | UNIQUE, NOT NULL | Category label. |

## Reports
| Field | Type | Key / Constraint | Description |
|---|---|---|---|
| report_id | UUID | Primary Key, generated | Report identifier. |
| reporter_id | UUID | FK users.user_id | Report owner. |
| category_id | BIGINT | FK categories.category_id | Item category. |
| report_type | VARCHAR(5) | LOST or FOUND | Report kind. |
| item_name | VARCHAR(120) | NOT NULL | Item name. |
| description | TEXT | NOT NULL | Item details. |
| location | VARCHAR(150) | NOT NULL | Relevant location. |
| item_date | DATE | NOT NULL | Date lost/found. |
| image_url | TEXT | Nullable | Optional image URL. |
| contact_method | VARCHAR(10) | EMAIL, PHONE, OTHER | Contact method. |
| contact_value | VARCHAR(180) | NOT NULL | Contact detail; served through authenticated endpoint. |
| status | VARCHAR(10) | OPEN or RESOLVED | Current status. |
| created_at | TIMESTAMPTZ | Default current timestamp | Creation time. |
| updated_at | TIMESTAMPTZ | Default current timestamp | Last update. |

Relationships: Users 1:N Reports; Categories 1:N Reports. Smart Matching works over existing reports and does not require a separate table.
