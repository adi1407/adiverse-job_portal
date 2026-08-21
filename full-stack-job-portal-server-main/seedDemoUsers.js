/**
 * Seed demo users for local / staging.
 * Run from server folder: node seedDemoUsers.js
 * Requires .env with DB_STRING set.
 */
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
const mongoose = require("mongoose");
const UserModel = require("./Model/UserModel");

const demoUsers = [
  {
    username: "Admin User",
    email: "admin@gmail.com",
    password: "Admin@123456",
    role: "admin",
    location: "Mumbai, India",
    gender: "other",
  },
  {
    username: "Recruiter One",
    email: "recruiter1@gmail.com",
    password: "Recruiter1#123456",
    role: "recruiter",
    location: "Bengaluru, India",
    gender: "other",
  },
  {
    username: "Job Seeker",
    email: "user1@gmail.com",
    password: "User1#123456",
    role: "user",
    location: "Delhi, India",
    gender: "other",
    resume: "https://example.com/demo-resume.pdf",
  },
];

async function seed() {
  if (!process.env.DB_STRING) {
    console.error("Missing DB_STRING in .env");
    process.exit(1);
  }

  await mongoose.connect(process.env.DB_STRING);
  console.log("Connected to DB");

  for (const user of demoUsers) {
    const existing = await UserModel.findOne({ email: user.email });
    if (existing) {
      existing.role = user.role;
      existing.username = user.username;
      existing.location = user.location;
      existing.gender = user.gender;
      if (user.resume) existing.resume = user.resume;
      existing.password = user.password; // will re-hash on save
      await existing.save();
      console.log(`Updated: ${user.email} (${user.role})`);
    } else {
      await new UserModel(user).save();
      console.log(`Created: ${user.email} (${user.role})`);
    }
  }

  await mongoose.disconnect();
  console.log("Done. Demo logins ready.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
