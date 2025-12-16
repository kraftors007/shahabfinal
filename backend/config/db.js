import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/saletome");
    console.log("MongoDB Connected (DB: saletome)");
  } catch (error) {
    console.log("DB Error:", error);
  }
};
