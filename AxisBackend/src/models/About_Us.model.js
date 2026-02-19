import { Schema,model } from "mongoose"
const AboutUsSchema=new Schema({
    title:{
        type:String
    },
    description:{
        type:String
    },
    image:{
        type:String
    },
    experienceYears:{
        type:Number
    }
},{timestamps:true})
const AboutUs=model("AboutUs",AboutUsSchema)
export default AboutUs;