import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.DB_URI as string;
    if (!uri) {
      throw new Error("DB_URI is not defined in environment variables");
    }

    const result = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 30000, // 30 seconds timeout
    });

    console.log(result.models);
    console.log("MongoDB connected successfully ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌:", error);
  }
};

export default connectDB;
