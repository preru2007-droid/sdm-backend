import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    sname : { type: String},
    sphone: {type:Number },
    smail: {type:String},
    spassword:{type:String}
})
export default mongoose.model("student",studentSchema)


