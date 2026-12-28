-- University Lost and Found Management System
-- Scope-aligned schema for Stage 1 requirements FR-01 to FR-08.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(100) NOT NULL CHECK (length(trim(full_name)) > 0),
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(10) NOT NULL DEFAULT 'STUDENT'
        CHECK (role IN ('STUDENT', 'ADMIN')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    category_id BIGSERIAL PRIMARY KEY,
    category_name VARCHAR(80) NOT NULL UNIQUE
        CHECK (length(trim(category_name)) > 0)
);

CREATE TABLE IF NOT EXISTS reports (
    report_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
    category_id BIGINT NOT NULL REFERENCES categories(category_id) ON DELETE RESTRICT,
    report_type VARCHAR(5) NOT NULL CHECK (report_type IN ('LOST', 'FOUND')),
    item_name VARCHAR(120) NOT NULL CHECK (length(trim(item_name)) > 0),
    description TEXT NOT NULL CHECK (length(trim(description)) > 0),
    location VARCHAR(150) NOT NULL CHECK (length(trim(location)) > 0),
    item_date DATE NOT NULL,
    image_url TEXT,
    contact_method VARCHAR(10) NOT NULL CHECK (contact_method IN ('EMAIL', 'PHONE', 'OTHER')),
    contact_value VARCHAR(180) NOT NULL CHECK (length(trim(contact_value)) > 0),
    status VARCHAR(10) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'RESOLVED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_reports_type_status ON reports(report_type, status);
CREATE INDEX IF NOT EXISTS idx_reports_category ON reports(category_id);
CREATE INDEX IF NOT EXISTS idx_reports_item_date ON reports(item_date);
CREATE INDEX IF NOT EXISTS idx_reports_reporter ON reports(reporter_id);
CREATE INDEX IF NOT EXISTS idx_reports_created_at ON reports(created_at DESC);

INSERT INTO categories (category_name) VALUES
    ('Electronics'), ('Bags'), ('Books'), ('Clothing'), ('Keys'), ('Accessories'), ('Other')
ON CONFLICT (category_name) DO NOTHING;
