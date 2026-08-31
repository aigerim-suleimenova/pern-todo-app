-- Run once, from a session NOT connected to perntodo (e.g. psql -d template1):
-- CREATE DATABASE perntodo;

CREATE TABLE todo (
    todo_id SERIAL PRIMARY KEY,
    description VARCHAR(255) NOT NULL,
    is_complete BOOLEAN DEFAULT false
);