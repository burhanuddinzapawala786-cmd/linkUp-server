
-- Up Migration

CREATE TYPE user_role AS ENUM (
    'participant',
    'organizer',
    'mentor'
);

CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT,
    password TEXT NOT NULL,
    linkedin_url TEXT CHECK (
        linkedin_url ~* '^https://([a-z]{2,3}\.)?linkedin\.com/in/[A-Za-z0-9_%-]+/?$'
    ),
    user_type user_role NOT NULL,
    college TEXT ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE events (
    event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organizer_id UUID NOT NULL REFERENCES users(user_id) ON DELETE RESTRICT,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    name TEXT NOT NULL,
    college TEXT,
    join_token TEXT NOT NULL UNIQUE,
    join_token_exp TIMESTAMPTZ NOT NULL,
    max_participants SMALLINT NOT NULL,
    max_mentors SMALLINT NOT NULL,
    par_joined SMALLINT DEFAULT 0,
    men_joined SMALLINT DEFAULT 0,
    status TEXT DEFAULT 'draft'
        CHECK(status IN ('draft', 'live', 'ended')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE sessions (
    session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ip TEXT NOT NULL,
    user_id TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    refresh_token TEXT NOT NULL,
    revoked BOOLEAN NOT NULL DEFAULT false
);