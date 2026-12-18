import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URL as string);
    return connect;
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
