import dotenv from "dotenv";

dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const [, , name, email, password] = process.argv;

if (!name || !email || !password) {
  console.error('Usage: npm run seed:admin -- "Admin Name" admin@example.com password123');
  process.exit(1);
}

const run = async () => {
  await connectDB();

  const normalizedEmail = email.toLowerCase().trim();
  let user = await User.findOne({ email: normalizedEmail });

  if (user) {
    user.role = "admin";
    user.status = "active";
    await user.save();
    console.log(`Existing user ${user.email} promoted to admin.`);
  } else {
    user = await User.create({ name, email: normalizedEmail, password, role: "admin" });
    console.log(`Admin user ${user.email} created.`);
  }

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
