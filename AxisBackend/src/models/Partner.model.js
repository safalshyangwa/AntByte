import {Schema,model} from 'mongoose';

const PartnerSchema=new Schema({
    name:{
        type:String,
    },
    logo:{
        type:String,
    },
    website:{
        type:String,
    }
},{timestamps:true})

const Partner=model("Partner",PartnerSchema)
export default Partner