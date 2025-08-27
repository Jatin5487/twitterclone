import { Schema, model } from "mongoose";

const UserSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
      followers: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  following: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
    bookmarks:{
        type:Array,
        default:[]
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    lastLogin: {
    type: Date,
    default: null
}
})

const UserModel = model("User", UserSchema)

export default UserModel; 