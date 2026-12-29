import mongoose from "mongoose";
import { Schema } from "mongoose";

const patientSchema = new Schema ({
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
    doctor:{
        type: Schema.Types.ObjectId,
        ref:"Doctor"
    },

    problem:{
         type : String,
        required : true,
        trim: true,
        index: true,

    }
},{timestamps : true})
export const Patient = mongoose.model("Patient", patientSchema)