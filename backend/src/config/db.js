import mongoose from 'mongoose'

export const connectDB = async ()=>{
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED SUCCESSFULLY!")
    }catch{
        console.error("error connecting to mongodb",error);
        process.exit(1); //exit with failure
    }
}