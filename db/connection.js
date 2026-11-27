import mongoose from "mongoose";

export const db_connection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("db connected successfully");
  } catch (error) {
    console.log("ERROR", error.message);
  }
};
