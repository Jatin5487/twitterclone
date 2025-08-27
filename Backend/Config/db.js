import mongoose, { connect } from "mongoose";
import "dotenv/config";

const connectDB  = async()=>{
    try {
        const conn = await connect(process.env.DATABASE_URI)
        console.log(`Database connected successfully ${conn.connection.host}`);
        
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

export default connectDB;