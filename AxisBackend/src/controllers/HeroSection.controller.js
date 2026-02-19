import HeroSection from "../models/HeroSection.model.js";

export const createHeroSection = async (req, res) => {
    const { title, subtitle, image, CTA, CTAlink } = req.body;
    
    try {
        const heroSection = await HeroSection.create({ title, subtitle, image, CTA, CTAlink });
        res.status(201).json({
            message: "Hero Section created successfully",
            data: heroSection
        });
        
    }
    catch (error) {
        res.status(500).json({ message: "Error creating Hero Section", error });
    }
};

export const getHeroSection = async (req, res) => {
    try {
        const heroSection = await HeroSection.find();
        res.status(200).json({
            message: "Hero Section fetched successfully",
            data: heroSection
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error fetching Hero Section", error });
    }
};

export const updateHeroSection = async (req, res) => {
    const { id } = req.params;
    const { title, subtitle, image, CTA, CTAlink } = req.body;

    try {
        const heroSection = await HeroSection.findByIdAndUpdate(id, { title, subtitle, image, CTA, CTAlink }, { new: true });
        if (!heroSection) {
            return res.status(404).json({ message: "Hero Section not found" });
        }
        res.status(200).json({
            message: "Hero Section updated successfully",
            data: heroSection
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error updating Hero Section", error });
    }
};

export const getHeroSectionById = async (req, res) => {
    const { id } = req.params;
    try {
        const heroSection = await HeroSection.findById(id);
        if (!heroSection) {
            return res.status(404).json({ message: "Hero Section not found" });
        }
        res.status(200).json({
            message: "Hero Section fetched successfully",
            data: heroSection
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error fetching Hero Section", error });
    }
};

export const deleteHeroSection = async (req, res) => {
    const { id } = req.params;     
    try {
        const heroSection = await HeroSection.findByIdAndDelete(id);
        if (!heroSection) {
            return res.status(404).json({ message: "Hero Section not found" });
        }
        res.status(200).json({
            message: "Hero Section deleted successfully",
            data: heroSection
        });
        
    } catch (error) {
        res.status(500).json({ message: "Error deleting Hero Section", error });
    }
};  