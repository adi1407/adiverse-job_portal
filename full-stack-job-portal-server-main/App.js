const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");

app.use(cookieParser(process.env.COOKIE_SECRET));

const allowedOrigins = [
    "https://mern-job-portal-seven.vercel.app",
    "https://adiverse-job-portal.onrender.com",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    process.env.FRONTEND_URL,
].filter(Boolean);

const isAllowedOrigin = (origin) => {
    if (!origin) return true;
    if (allowedOrigins.includes(origin)) return true;
    // Allow Vercel production + preview URLs (including team suffixes)
    if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return true;
    if (/^https:\/\/[a-z0-9-]+\.onrender\.com$/i.test(origin)) return true;
    return false;
};

// Middlewares
app.use(express.json());
app.use(
    cors({
        origin(origin, callback) {
            if (isAllowedOrigin(origin)) {
                // Reflect specific origin (required when credentials: true)
                callback(null, origin || true);
            } else {
                callback(null, false);
            }
        },
        methods: ["GET", "POST", "DELETE", "PUT", "PATCH", "OPTIONS"],
        credentials: true,
    })
);

// Custom Middlewares
const {
    authenticateUser,
} = require("./Middleware/UserAuthenticationMiddleware");

// Routers
const JobRouter = require("./Router/JobRouter");
const UserRouter = require("./Router/UserRouter");
const AuthRouter = require("./Router/AuthRouter");
const AdminRouter = require("./Router/AdminRouter");
const ApplicationRouter = require("./Router/ApplicationRouter");

// Connecting routes (lowercase paths match the Vite client)
app.use("/api/v1/jobs", authenticateUser, JobRouter);
app.use("/api/v1/users", authenticateUser, UserRouter);
app.use("/api/v1/auth", AuthRouter);
// Back-compat for older clients / misconfigured casing
app.use("/api/v1/Auth", AuthRouter);
app.use("/api/v1/Jobs", authenticateUser, JobRouter);
app.use("/api/v1/Users", authenticateUser, UserRouter);
app.use("/api/v1/Admin", authenticateUser, AdminRouter);
app.use("/api/v1/Application", authenticateUser, ApplicationRouter);
app.use("/api/v1/admin", authenticateUser, AdminRouter);
app.use("/api/v1/application", authenticateUser, ApplicationRouter);

module.exports = app;
