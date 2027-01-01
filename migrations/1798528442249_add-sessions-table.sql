-- Up Migration
CREATE TABLE sessions (
    session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ip TEXT NOT NULL,
    user_id TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    refresh_token TEXT NOT NULL,
    revoked BOOLEAN NOT NULL DEFAULT false
);
-- Down Migration