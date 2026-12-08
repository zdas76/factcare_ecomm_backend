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

User API (under `/api/v1`):

- `POST /users` creates a user. Required fields: `name`, `addressId` (UUID),
  `phone` (string), and `password`; `email` is optional and role defaults to
  `customer`.
- `GET /users/:id` retrieves a user by UUID.
- `DELETE /users/:id` deletes a user by UUID.

Passwords are hashed before storage and are not included in user responses.

### Database schema updates
The Drizzle config reads `DATABASE_URL` from `.env`. After changing a schema:
```sh
bun run db:generate
```
Review the generated SQL in `drizzle/`, then apply it:
```sh
bun run db:migrate
```
For local development only, `bun run db:push` synchronizes the schema directly
without generating a migration. This project has no existing Drizzle migration
history, so inspect the first generated migration before applying it to a
database that may already contain tables. The new required `address_id` column
also needs valid UUID values for existing user rows before it can be made
`NOT NULL`.
