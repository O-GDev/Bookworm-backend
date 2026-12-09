import mongoose from 'mongoose';

export const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected");
    }catch(error){
        console.log("Error connecting to db", error);
        process.exit(1);
    }
}