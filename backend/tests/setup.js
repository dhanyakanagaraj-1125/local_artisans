
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const TEST_DB_URI = process.env.MONGO_URI;

export const connectTestDB = async () => {
    if (!TEST_DB_URI) {
        throw new Error("MONGO_URI is missing in .env");
    }

    await mongoose.connect(TEST_DB_URI, {
        dbName: "mern_test"
    });

    console.log("MongoDB Atlas Test Database Connected");
};

export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const key of Object.keys(collections)) {
        await collections[key].deleteMany({});
    }
};

export const closeTestDB = async () => {
    await mongoose.connection.close();

    console.log("MongoDB Atlas Test Database Disconnected");
};
