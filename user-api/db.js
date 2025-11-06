

import mongoose, { Schema } from "mongoose";

const ObjectId=mongoose.Schema.Types.ObjectId;

const User=new Schema({
    username:String,
    email:String,
    password:String
})

export const UserModel=mongoose.model('user',User)
