
import AboutUs from "../models/About_Us.model.js";
export const createAboutUs = async (req, res) => {
    const { title, description } = req.body;

    try {
        const aboutUs = await AboutUs.create({ title, description });
        res.status(201).json({
            message: "About Us created successfully",
            data: aboutUs
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error creating About Us", error });
    }
};

export const getAboutUs = async (req, res) => {
    try {
        const aboutUs = await AboutUs.find();
        res.status(200).json({
            message: "About Us fetched successfully",           

            data: aboutUs
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error fetching About Us", error });
    }
};

export const updateAboutUs = async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;

    try {
        const aboutUs = await AboutUs.findByIdAndUpdate(id, { title, description }, { new: true });
        if (!aboutUs) {
            return res.status(404).json({ message: "About Us not found" });
        }
        res.status(200).json({
            message: "About Us updated successfully",
            data: aboutUs
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error updating About Us", error });
    }
};

export const deleteAboutUs = async (req, res) => {
    const { id } = req.params;     
    try {
        const aboutUs = await AboutUs.findByIdAndDelete(id);
        if (!aboutUs) {
            return res.status(404).json({ message: "About Us not found" });
        }
        res.status(200).json({
            message: "About Us deleted successfully",
            data: aboutUs
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error deleting About Us", error });
    }
};  

export const getAboutUsById = async (req, res) => {
   
    }
