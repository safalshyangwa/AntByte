import { Schema,model } from "mongoose";

const HeroSectionSchema=new Schema({
    title:{
        type:String},
    subtitle:{
        type:String},
        image:{
        type:String},
        CTA:{
        type:String
        },
        CTAlink:{
        type:String
        }
},{timestamps:true})

const HeroSection=model("HeroSection",HeroSectionSchema)
export default HeroSection
