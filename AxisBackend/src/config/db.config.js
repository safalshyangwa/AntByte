import mongoose from "mongoose";

const connectDB = async () => {
  const { DATABASE_HOST, DATABASE_PORT, DATABASE_NAME } = process.env;



  const dbURI = `mongodb://${DATABASE_HOST}:${DATABASE_PORT}/${DATABASE_NAME}`;

  try {
    await mongoose.connect(dbURI)
    console.log(`Connected to MongoDB at ${DATABASE_HOST}:${DATABASE_PORT}`);
  } catch (err) {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1); // Stop the app if it can't reach the DB
  }
};

export default connectDB;
