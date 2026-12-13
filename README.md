<<<<<<< HEAD
# Backend-ledger
REST API for user authentication, account management, and ledger-based transfers, built with Node.js, Express, and MongoDB. Includes JWT auth, idempotency keys, and email notifications.
=======
# LedgerFlow API

A REST API for user authentication, account management, and account-to-account transactions. Built with Node.js, Express, and MongoDB/Mongoose.

## Features

- Register and log in with email and password. Passwords are hashed with bcryptjs; successful authentication returns a JWT and sets a cookie.
- Create accounts, list the signed-in user's accounts, and check an account balance.
- Transfer funds between accounts using ledger entries and transaction records.
- Prevent duplicate transaction processing with a client-supplied idempotency key.
- Send registration and transaction emails through Gmail OAuth2/Nodemailer.
- Restrict the initial-funds endpoint to system users.

## Stack and tools

- **Runtime/API:** Node.js, Express 5
- **Database:** MongoDB with Mongoose; MongoDB Atlas can host the database and MongoDB Compass can inspect it.
- **API testing:** Postman
- **Email:** Nodemailer with Gmail OAuth2 credentials (Google OAuth Playground can help obtain OAuth tokens during setup).
- **IDs:** Use a UUID generator to create a fresh idempotency key for each new transfer request, and reuse that same key when retrying that request.

## Requirements

- Node.js and npm
- A MongoDB connection string (local MongoDB or MongoDB Atlas)
- Gmail OAuth2 credentials if email notifications are enabled

## Setup

1. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/<your-username>/<your-repository>.git
   cd <your-repository>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root. Use your own values:

   ```env
   MONGO_URI=mongodb+srv://<db-user>:<db-password>@<cluster>/<database>?retryWrites=true&w=majority
   JWT_SECRET=<long-random-secret>
   EMAIL_USER=<your-gmail-address>
   CLIENT_ID=<google-oauth-client-id>
   CLIENT_SECRET=<google-oauth-client-secret>
   REFRESH_TOKEN=<google-oauth-refresh-token>
   ```

   Email variables are needed for the Gmail OAuth2 mail service. Never commit real credentials.

4. Start the API:

   ```bash
   npm run dev
   ```

   The server listens on `http://localhost:3000`. For a normal Node.js start, run `npm start`.

## API routes

All request and response bodies use JSON. Authenticated routes accept the JWT from the `token` cookie or an `Authorization: Bearer <token>` header.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/register` | No | Register a user. Body: `{ "name", "email", "password" }` |
| `POST` | `/api/auth/login` | No | Log in. Body: `{ "email", "password" }` |
| `POST` | `/api/accounts` | Yes | Create an account for the signed-in user |
| `GET` | `/api/accounts` | Yes | List the signed-in user's accounts |
| `GET` | `/api/accounts/balance/:accountId` | Yes | Get an owned account's balance |
| `POST` | `/api/transactions` | Yes | Transfer between accounts. Body: `{ "fromAccount", "toAccount", "amount", "idempotencyKey" }` |
| `POST` | `/api/transactions/system/initial-funds` | System user | Create an initial-funds transaction. Body: `{ "toAccount", "amount", "idempotencyKey" }` |

### Transfer example

```json
{
  "fromAccount": "<source-account-id>",
  "toAccount": "<destination-account-id>",
  "amount": 250,
  "idempotencyKey": "<unique-uuid>"
}
```

Use a new unique key for each logical transfer. If a request times out and you retry it, reuse its original key.

## Postman

Create a Postman collection for the routes above. For authenticated requests, either capture the `token` returned by register/login and set `Authorization: Bearer <token>`, or preserve the login cookie. Store local values such as the API base URL and account IDs in a Postman environment, not in a public collection.

## Project structure

```text
├── server.js
├── src/
│   ├── app.js
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── services/email.service.js
├── package.json
└── package-lock.json
```

## Notes

The repository currently has no automated test suite configured. The `npm test` script is a placeholder; exercise the routes with Postman while developing.

## License

No license has been selected yet. Add a `LICENSE` file before publishing if you want to grant others explicit reuse rights.
>>>>>>> 4e9dfc5 (Add project and README)
