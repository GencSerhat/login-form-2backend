import mongoose from "mongoose";
import { ENV } from "./env.js";

export async function connectDB() {
    const uri = process.env.MONGO_URI;
    if(!uri) {
throw new Error("MONGO_URI is not defined in .env");
    }
    try {
        mongoose.set("strictQuery", true);
        await mongoose.connect(uri);
        console.log(`MongoDB connection (${ENV.NODE_ENV})`);
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        throw error;
    }
}
