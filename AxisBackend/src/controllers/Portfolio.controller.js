
import Portfolio from "../models/Portfolio.model.js";

export const createPortfolio=async(req,res)=>{
    const body=req.body;
    const image=req.file? req.file.filename : null;
    
    try {   
    const newPortfolio=await Portfolio({...body,image});
    await newPortfolio.save();
    
    res.status(201).json({
        message:"Portfolio created successfully",
        data:newPortfolio
    });
        
    } catch (error) {
        res.status(500).json({message:"Error creating portfolio",error});
    }
};

export const getPortfolios=async(req,res)=>{
    try {
        const portfolios=await Portfolio.find();
        res.status(200).json({
            message:"Portfolios fetched successfully",
            data:portfolios
        });
        
    } catch (error) {
        res.status(500).json({message:"Error fetching portfolios",error});
    }
};

export const getPortfolioById=async(req,res)=>{
    const{id}=req.params;
    try {
        const portfolio=await Portfolio.findById(id);
        if(!portfolio){
            return res.status(404).json({message:"Portfolio not found"});
        }
        res.status(200).json({
            message:"Portfolio fetched successfully",
            data:portfolio
        });
        
    } catch (error) {
        res.status(500).json({message:"Error fetching portfolio",error});
    }
};

export const updatePortfolio=async(req,res)=>{
    const{id}=req.params;
    const{title,description}=req.body;
    
    try {   
    const updatedPortfolio=await Portfolio.findByIdAndUpdate(id,{title,description},{new:true});
    if(!updatedPortfolio){
        return res.status(404).json({message:"Portfolio not found"});
    }
    
    res.status(200).json({
        message:"Portfolio updated successfully",
        data:updatedPortfolio
    });
        
    } catch (error) {
        res.status(500).json({message:"Error updating portfolio",error});
    }
};

export const deletePortfolio=async(req,res)=>{
    const{id}=req.params;
    
    try {   
    const deletedPortfolio=await Portfolio.findByIdAndDelete(id);
    if(!deletedPortfolio){
        return res.status(404).json({message:"Portfolio not found"});
    }
    
    res.status(200).json({
        message:"Portfolio deleted successfully",
        data:deletedPortfolio
    });
        
    } catch (error) {
        res.status(500).json({message:"Error deleting portfolio",error});
    }
};