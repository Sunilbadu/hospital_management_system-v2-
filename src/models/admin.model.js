import mongoose ,{Schema} from "mongoose";

const adminSchema = new Schema ({
    username:{
        type : String,
        required : true,
        trim: true,
        index: true,
    },
    password :{
        type : String,
        required : true,
        trim: true,
        index: true,
    }
}, {timestamps : true})

export const admin = mongoose.model("Admin" , adminSchema)