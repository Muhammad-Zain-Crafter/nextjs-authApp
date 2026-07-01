import mongoose from "mongoose";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL!);
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log("MongoDB connected successfully!");
        })
    }
    catch (error) {
        console.log("Error connecting to database", error);
        throw error;
    }
}