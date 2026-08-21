## Project Title: `AdiVerse Job Portal`

### Demo login credentials

Run the seed script on the backend once (with `DB_STRING` set), then use:

| Role | Email | Password |
|------|--------|----------|
| **Admin** | `admin@gmail.com` | `Admin@123456` |
| **Recruiter** | `recruiter1@gmail.com` | `Recruiter1#123456` |
| **User (job seeker)** | `user1@gmail.com` | `User1#123456` |

```sh
cd full-stack-job-portal-server-main
node seedDemoUsers.js
```

## Install

This project uses [node](http://nodejs.org) and [npm](https://npmjs.com).

### Frontend

```sh
cd full-stack-job-portal-client-main
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` (e.g. `https://your-api.onrender.com/api/v1`).

### Backend

```sh
cd full-stack-job-portal-server-main
npm install
npm run dev
```

Add `.env` with `DB_STRING`, `COOKIE_SECRET`, `COOKIE_NAME`, `JWT_SECRET`, and optionally `FRONTEND_URL`.

## License

[MIT](LICENSE)
