import Social from "../models/Social.model.js";

export const createSocial=async(req,res)=>{
    const{platform,link,icon}=req.body;
    try {
        const social=await Social.create({platform,link,icon});
        res.status(201).json({
            message:"Social created successfully",
            data:social
        });
        
    } catch (error) {
        res.status(500).json({message:"Error creating Social",error});
    }
}

export const getSocial=async(req,res)=>{
    try {
        const social=await Social.find();
        res.status(200).json({
            message:"Social fetched successfully",
            data:social
        });
        
    } catch (error) {
        res.status(500).json({message:"Error fetching Social",error});
    }
}

export const updateSocial=async(req,res)=>{
    const{id}=req.params;
    const{platform,link,icon}=req.body;
    try {
        const social=await Social.findByIdAndUpdate(id,{platform,link,icon},{new:true});
        if(!social){
            return res.status(404).json({message:"Social not found"});
        }
        res.status(200).json({
            message:"Social updated successfully",
            data:social
        });
        
    } catch (error) {
        res.status(500).json({message:"Error updating Social",error});
    }
}

export const deleteSocial=async(req,res)=>{
    const{id}=req.params;
    try {
        const social=await Social.findByIdAndDelete(id);
        if(!social){
            return res.status(404).json({message:"Social not found"});
        }
        res.status(200).json({
            message:"Social deleted successfully",
            data:social
        });
        
    } catch (error) {
        res.status(500).json({message:"Error deleting Social",error});
    }
}