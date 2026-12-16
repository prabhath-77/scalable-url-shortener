
import mongoose from "mongoose";
import dns from "node:dns";

const connectDB = async () => {
    try {
        // Use Google DNS for MongoDB SRV lookups
        dns.setServers(["8.8.8.8", "8.8.4.4"]);

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;
