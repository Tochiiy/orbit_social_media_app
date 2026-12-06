// MongoDB connection
import mongoose from "mongoose";

const connectDb = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGODB_URL as string);
    console.log("db connected");
  } catch (error) {
    console.log("db error");
  }
};

export default connectDb;