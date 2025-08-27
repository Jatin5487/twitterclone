import mongoose, { Schema, model } from "mongoose";

const TweetSchema = new Schema({
    description:{
        type:String,
        required:true
    },
    like:{
        type:Array,
        default:[]
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    userDetails:{
        type:Array,
        default:[]
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

const TweetModel = model("Tweet", TweetSchema)

export default TweetModel; 