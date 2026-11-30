# Campus Library Deployment

## Part 1: Repository
Commands:
- git init
- git branch -M main
- git add .
- git commit -m "initial app"
- git checkout -b deploy

## Part 2: Docker Images
Commands:
- docker build -t library-backend:v1 ./backend
- docker build -t library-frontend:v1 ./frontend

## Part 3: Docker Compose
Commands:
- docker compose up -d --build
- docker compose ps
NAME              IMAGE                     COMMAND                  SERVICE    CREATED         STATUS                   PORTS
campus-backend    campus-library-backend    "docker-entrypoint.s…"   backend    2 minutes ago   Up 2 minutes             5001/tcp
campus-db         postgres:17-alpine        "docker-entrypoint.s…"   db         2 minutes ago   Up 2 minutes (healthy)   5432/tcp
campus-frontend   campus-library-frontend   "/docker-entrypoint.…"   frontend   2 minutes ago   Up 2 minutes             0.0.0.0:8080->80/tcp, [::]:8080->80/tcp

