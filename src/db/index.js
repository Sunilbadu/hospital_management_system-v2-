import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dotenv from "dotenv";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config({
    path: "./.env"
});
const connectDB = async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log("mongodb connection sucessful...!!!")
        console.log(`${DB_NAME} connection sucessful`)
        console.log("Mongo URI:", process.env.MONGODB_URI);
    } catch (error) {
        console.log("error:",error)
        console.log("Mongo URI:", process.env.MONGODB_URI);
        process.exit(1)
    }
}

export default connectDB