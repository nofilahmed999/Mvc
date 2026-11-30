import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name : String,
    email :{
        type:String,
        unique:true,
        required :true
    },
     password :{
        type:String,
        required :true,
        minlength:[8,"Password must be greater than 8"],
    },
    
    age:{
        type:Number,
        required:true,
        min:[18,"Age must be 18 or 18 above"]
    }
}) 


const User = mongoose.model("user",userSchema)
export default User