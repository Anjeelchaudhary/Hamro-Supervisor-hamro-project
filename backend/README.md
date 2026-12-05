# Hamro Supervisor API

Standalone Node.js/Express API for the existing Hamro Supervisor frontend. All paths are relative to the API base URL.

## Requirements and local setup

- Node.js 20+
- MongoDB (local or an existing MongoDB deployment)
- SMTP account for sending invitations

From `backend/`:

```sh
npm install
cp .env.example .env
# Set MONGODB_URI, a random JWT_SECRET of at least 32 characters,
# FRONTEND_ORIGINS, and SMTP settings in .env.
npm start
```

By default the API listens on port `4000`. MongoDB connection selection, connect, and socket operations have bounded timeouts. Startup fails with a clear message if configuration or MongoDB is unavailable. Requests are limited to 16 KiB, protected with Helmet, and credential endpoints are rate limited.

In the frontend root, create a local `.env` containing (the root `.gitignore` excludes it):

```dotenv
VITE_API_BASE_URL=http://localhost:4000
```

The frontend retains its existing hosted API default when this variable is unset. Restart Vite after changing environment variables.

`FRONTEND_ORIGINS` is a comma-separated allowlist (for example `http://localhost:5173`). Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`. The invitation endpoint returns `503` when SMTP is not configured or cannot send; it does not report a false success. `INVITATION_TTL_HOURS` controls invitation expiry (72 hours by default).

## Authentication and response format

Register and login return `{ "message": "...", "token": "...", "user": { "id", "name", "email", "roles", "profile" } }`. Use `Authorization: Bearer <token>` for protected routes. Password hashes are never returned.

> **Important security risk:** Public signup accepts the selected `Admin`, `Supervisor`, or `Student` role. Anyone can select `Admin` and create an Admin account. This is intentional per the approved plan, but is a material production security risk; review this policy before deployment.

## API routes

| Method and path | Auth | Notes |
| --- | --- | --- |
| `GET /health` | No | `200` with database `connected`, or `503` when not ready. |
| `POST /register` | No | JSON `{ "name", "email", "password", "roles" }`; roles are `Admin`, `Supervisor`, `Student`. |
| `POST /user/login` | No | JSON `{ "email", "password" }`. |
| `GET /user/getTeam` | Bearer | Returns `{ "team": null, "project": [] }` if not in a team; otherwise a team with `members` and a project array. |
| `POST /team/register` | Bearer | JSON `{ "name", "description" }`; creates a team owned by the caller and adds them as a member. |
| `POST /project/create` | Bearer | JSON `{ "name", "description" }`; attaches project to the caller's owned team. |
| `GET /schedule/getSchedule` | Bearer | Returns the caller's schedules as an array of `{ "id", "date", "time": { "from", "to" } }`. |
| `POST /schedule/create` | Bearer | JSON `{ "date": "YYYY-MM-DD", "time": { "from": "09:00", "to": "10:00" } }`; end must follow start. |
| `POST /email/invite` | Bearer | JSON `{ "email", "role" }`; team owner only. Sends an expiring email link. |
| `POST /email/invite/response` | Bearer | JSON `{ "team": "<team-id>", "status": "accept" \| "decline", "user": "<email-token>" }`; only the invited account can respond, and response is single-use. |

`GET /user/getTeam` includes a boolean `team.isOwner` field so the frontend can show owner-only invitation controls correctly.
For a shareable invitation that does not use SMTP, call `POST /email/invite` with `{ "email", "role", "delivery": "link" }`; the response includes an expiring `invitationUrl`. The invitee must sign in with the address the link was created for.
Team owners can remove members with `DELETE /team/members/:memberId`. Team members can create projects; the project creator and team owner can update a project with `PATCH /project/:projectId` or delete it with `DELETE /project/:projectId`. Project responses include `canManage` for the current member.

Protected data reads and writes are scoped to the authenticated user/team. Inputs and IDs are validated; errors use `{ "message": "..." }` with explicit 4xx/5xx statuses.

`POST /roll` and `GET /student/getSchedule` are deliberately out of scope: the frontend contains unused wrappers for them but has no active callers or discoverable request/response contract. No behavior is invented for these paths.

## Tests

```sh
npm test
```

The tests use an ephemeral MongoDB instance and a fake mailer; no cloud services or live SMTP account are needed.
