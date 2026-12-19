import mongoose from "mongoose";
const mongoUrl ="mongodb://localhost:27017/student"

export const connectDB = async() =>{
try{
      const mongoCon = await mongoose.connect(mongoUrl)
      console.log("mongoDB is connected successfully")
}catch (error) {
    console.log(error)

}
}
