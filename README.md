# Campus Library

A small web app the college library uses to track its books and who has borrowed each one.

You do not need to change any application code, except the two places this README points out.

## Parts

| Folder | What it is | Port |
|---|---|---|
| `frontend/` | React app (built with Vite). `npm run build` writes static files to `frontend/dist/`. | served by nginx on 80 |
| `backend/` | Node.js 24 + Express API. Start it with `npm start`. | 5001 |
| `db/init.sql` | Creates the `books` table and adds 5 books. PostgreSQL 17 runs it once, on an empty data folder. | 5432 |

The browser only talks to the frontend. Every API call the React app makes starts with `/api/`, and
`frontend/nginx.conf` forwards those calls to the backend. That file has two blanks for you to fill in:
`BACKEND_HOST` and `BACKEND_PORT`.

## Backend settings

The backend reads these environment variables:

| Variable | Meaning | Example |
|---|---|---|
| `PORT` | Port the API listens on | `5001` |
| `DB_HOST` | Host name of the PostgreSQL server | `db` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_NAME` | Database name | `library` |
| `DB_USER` | Database user | `librarian` |
| `DB_PASSWORD` | Database password | (choose your own) |

## Backend endpoints

| Method and path | Returns |
|---|---|
| `GET /api/healthz` | `200` whenever the Node process is running. Does not check the database. |
| `GET /api/ready` | `200` when the database answers, `503` when it does not. |
| `GET /api/version` | The backend version (`v1`) and the host name of the container that answered. |
| `GET /api/books` | All books. |
| `POST /api/books` | Adds a book. JSON body: `title`, `author`, and optional `borrowed_by`. |

## Version

The version the backend reports is set in one line, in `backend/src/version.js`. The web page shows it
at the top right.
