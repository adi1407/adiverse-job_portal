require("dotenv").config();
const dns = require("dns");
const mongoose = require("mongoose");

// Many Windows networks break SRV lookups for mongodb+srv:// (querySrv ECONNREFUSED).
// Using public resolvers before connect often fixes it; if not, use a mongodb:// URI in .env.
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);

async function DBConnectionHandler() {
    try {
        await mongoose.connect(process.env.DB_STRING);
        console.log("db connected successfully");
    } catch (err) {
        console.error(`DB connection failed: ${err.message}`);
        if (
            err.message.includes("querySrv") ||
            err.message.includes("ECONNREFUSED")
        ) {
            console.error(`
→ SRV/DNS issue (common on some networks). Try in order:
  1) Atlas → Network Access: allow 0.0.0.0/0 or your current IP.
  2) Another network or hotspot; turn VPN off/on; run: ipconfig /flushdns (admin CMD).
  3) Use the STANDARD URI (mongodb://...) from Atlas Connect instead of mongodb+srv://
     (avoids SRV DNS). Paste that full string into DB_STRING in .env.
  4) Optional: set NODE_OPTIONS=--dns-result-order=ipv4first then npm run dev
`);
        }
        process.exit(1);
    }
}

module.exports = DBConnectionHandler;
