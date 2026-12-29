import mongoose from "mongoose";
import { Schema } from "mongoose";

const doctorSchema = new Schema ({
    name:{
            type : String,
        required : true,
        trim: true,
        index: true,

    },
    address:{
     type : String,
        required : true,
        trim: true,
        index: true,
    },
    age:{
     type : Number,
        required : true,
        trim: true,
        index: true,
    },
    phn:{
        type : String,
        required : true,
        trim: true,
        index: true,

    },
    qualification:{
         type : String,
        required : true,
        trim: true,
        index: true,

    }
},{timestamps : true})

export const Doctor = mongoose.model("Doctor", doctorSchema)