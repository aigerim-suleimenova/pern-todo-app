# PERN Todo

A simple full-stack todo app built with PostgreSQL, Express, React, and Node (PERN stack).

## Stack

- **Client**: React (Create React App), Bootstrap
- **Server**: Express, `pg`, CORS
- **Database**: PostgreSQL

## Project structure

```
nodenew/
├── client/    # React frontend
└── server/    # Express API + Postgres access
```

## Setup

1. Create the database:
   ```bash
   psql -U postgres -d template1 -c "CREATE DATABASE perntodo;"
   psql -U postgres -d perntodo -f server/database.sql
   ```
2. Configure the server:
   ```bash
   cd server
   cp .env.example .env   # fill in your local Postgres credentials
   npm install
   node index.js
   ```
3. Run the client:
   ```bash
   cd client
   npm install
   npm start
   ```

The client runs on `http://localhost:3000` and talks to the API on `http://localhost:5001`.

## API

| Method | Route          | Description       |
|--------|----------------|--------------------|
| GET    | `/todos`       | List all todos     |
| GET    | `/todos/:id`   | Get one todo       |
| POST   | `/todos`       | Create a todo      |
| PUT    | `/todos/:id`   | Update a todo      |
| DELETE | `/todos/:id`   | Delete a todo      |
