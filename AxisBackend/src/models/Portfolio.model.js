import { Schema,model } from "mongoose";

const PortfolioSchema=new Schema({
    title:{
        type:String
    },
    description:{
        type:String
    },
    cover_Image:{
        type:String
    },
    tag:{
        type:[String],
        default:["ReactJS","NodeJS"]
      
    },
    projectLink:{
        type:String
    }   
},{timestamps:true})
  
const Portfolio=model("Portfolio",PortfolioSchema)
export default Portfolio