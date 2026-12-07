To install dependencies:
```sh
bun install
```

Configure the required environment variables before starting the API:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/fastcare
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters-long
```

`PORT` defaults to `5000`, `CORS_ORIGINS` defaults to `http://localhost:5173`,
and token lifetimes default to `15m` and `7d`. Set multiple allowed origins in
`CORS_ORIGINS` as a comma-separated list.

To run:
```sh
bun run dev
```

The API is available at http://localhost:5000.
