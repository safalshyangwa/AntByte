import {Schema,model} from 'mongoose';

const SocialSchema=new Schema({
    platform:{
        type:String,
    },
    link:{
        type:String,
    },
    icon:{
        type:String,
    }
},{timestamps:true})

const Social=model("Social",SocialSchema)
export default Social