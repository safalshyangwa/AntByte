import { Schema,model } from "mongoose";

const ContactSchema=new Schema({
    name:{
        type:String},
    email:{
        type:String},
        subject:{
        type:String
        },
        message:{
        type:String}
},{timestamps:true})

const Contact=model("Contact",ContactSchema)
export default Contact