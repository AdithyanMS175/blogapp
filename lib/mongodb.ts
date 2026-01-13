import mongoose from "mongoose"

const connectionString = process.env.MONGODB_URL as string;

export const connectDB = async () => {
    try{
        const res = await mongoose.connect(connectionString)
        console.log("Database connected Successfully")

    }catch(err){
        console.log("Database Connection failed")
        console.log(err);
        
    }

}