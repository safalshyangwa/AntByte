import Partner from "../models/Partner.model.js";

export const createPartner = async (req, res) => {
    const { name, logo } = req.body;
    
    try {
        const partner = await Partner.create({ name, logo });
        res.status(201).json({
            message: "Partner created successfully",
            data: partner
        });
        
    }
    catch (error) {
        res.status(500).json({ message: "Error creating Partner", error });
    }
};

export const getPartners = async (req, res) => {
    try {
        const partners = await Partner.find();
        res.status(200).json({
            message: "Partners fetched successfully",
            data: partners
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error fetching Partners", error });
    }
};

export const getPartnerById = async (req, res) => {
    const { id } = req.params;
    try {
        const partner = await Partner.findById(id);
        if (!partner) {
            return res.status(404).json({ message: "Partner not found" });
        }
        res.status(200).json({
            message: "Partner fetched successfully",
            data: partner
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error fetching Partner", error });
    }
};

export const updatePartner = async (req, res) => {
    const { id } = req.params;
    const { name, logo } = req.body;

    try {
        const partner = await Partner.findByIdAndUpdate(id, { name, logo }, { new: true });             
        if (!partner) {
            return res.status(404).json({ message: "Partner not found" });
        }
        res.status(200).json({
            message: "Partner updated successfully",
            data: partner
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error updating Partner", error });
    }
};

export const deletePartner = async (req, res) => {
    const { id } = req.params;     
    try {
        const partner = await Partner.findByIdAndDelete(id);
        if (!partner) {
            return res.status(404).json({ message: "Partner not found" });
        }
        res.status(200).json({
            message: "Partner deleted successfully",
            data: partner
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error deleting Partner", error });
    }
};