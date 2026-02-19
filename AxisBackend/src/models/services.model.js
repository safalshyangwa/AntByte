import mongoose from "mongoose";
import { minLength } from "zod";


const ServiceSchema=new mongoose.Schema({

    title:{
        type:String,
        required:[true,"Title is required"],
        minLength:[3,"Title must be at least 3 characters"],
        maxLength:100

    },
    description:{
        type:String,
        required:[true,"Description is required"],
        minLength:[10,"Description must be at least 10 characters"],
        maxLength:1000
    },
        Image:{
        type:String,
        required:[true,"Cover Image is required"]
    },
    type:{
        type:String,
        required:[true,"Type is required"],
        enum:{
            values:["web","mobile","desktop","other"],
            message:"Type must be either web, mobile, desktop or other"
        }
    }
  

},{timestamps:true})


const Service=mongoose.model("services",ServiceSchema)
export default Service
