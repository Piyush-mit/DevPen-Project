import mongoose from "mongoose"
import { ENV } from "./env";


export const dbconnect = async () => {
    try {
        if (mongoose.connection.readyState === 1) return;
        await mongoose.connect(ENV.MONGO_URL);
        console.log("Connected to database");
    } catch (error) {
        console.error("Error connecting to database", error);
        throw error;
    }
}
