const mongoose = require("mongoose");
const dotenv = require("dotenv").config();
const app = require("./App");

// DB Connection
const DBConnectionHandler = require("./Utils/DBconnect");
DBConnectionHandler();

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Job Hunter Server is running!");
});
// 404 Error handler
app.use("*", (req, res) => {
    res.status(404).json({ message: "Not Found" });
});

// Error Handeling Middleware(default synchronous error handling middleware from express)
app.use((err, req, res, next) => {
    if (res.headersSent) {
        next("There was a problem");
    } else {
        if (err.message) {
            res.status(err.status || 500).send(err.message);
        } else {
            res.status(500).send("Something went wrong");
        }
    }
});

const server = app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});
server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
        console.error(
            `Port ${port} is already in use. Close the other terminal running the server, or run:\n` +
                `  netstat -ano | findstr :${port}\n` +
                `  taskkill /PID <pid_from_last_column> /F\n` +
                `Or set PORT=5001 in .env and restart.`
        );
        process.exit(1);
    } else {
        throw err;
    }
});
