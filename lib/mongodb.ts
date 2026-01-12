import mongoose from 'mongoose'

const connectionString = process.env.MONGOBD_URL as string

export const connectDB = async ()=>{
    try{
       const res = await mongoose.connect(connectionString)
       console.log("database connected")
    }catch(err){
        console.log("databse connection failed")
        console.log(err)
    }
}