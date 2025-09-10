import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


const connectDB = async () => {
 
    try {

        const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("❌ MONGODB_URI is missing from .env");
  }
  

        const connectInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\n MONGODB CONNECTED || DB HOST ${connectInstance.connection.host}`);
    } catch (error) {
        console.log(" errrorin connecting dbbbaa " , error);
        process.exit(1)
    }

}

export  default connectDB;