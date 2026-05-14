const mongoose = require("mongoose");
const connectDB = async () => { try { await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/cloudvault"); console.log("MongoDB connected"); } catch(e) { console.error(e); } };
module.exports = connectDB;
