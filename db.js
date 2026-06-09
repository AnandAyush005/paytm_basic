import mongoose, {Schema} from "mongoose";
import connectDB from "./config.js";


const userSchema = new Schema({

    username : {
        type : String,
        unique : true,
        trim : true,
        required : true
    },

    password : {
        type : String,
        required : true,
        trim : true
    },

    firstName : {
        type : String,
        required : true,
        trim : true
    },

    lastName : {
        type : String,
        trim : true
    }
})

const accountSchema = new Schema({

    userId : {
        type : mongoose.Types.ObjectId,
        required : true,
        trim : true
    },

    balance : {
        type : Number,
        default : 0
    }
})

const userModel = new mongoose.model("users", userSchema);
const accountModel = new mongoose.model("accounts", accountSchema);

export {userModel, accountModel};