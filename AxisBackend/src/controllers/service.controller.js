import Service from "../models/services.model.js";

export const getService = (req, res) => {
  res.send("Service Route is working");
};

export const getServiceById = (req, res) => {
  const id = req.params.id;
  res.json({ message: `You requested data for id: ${id}` });
};

export const postServiceData = async (req, res) => {
  const data = req.body;
try {
    const createService = await Service.create(data);
    res.status(201).json({
      message: "Service created successfully",
      data: createService,
    });
    
} catch (error) {
  res.status(500).json({ message: "Error creating service", error });   
}
};

export const updateServiceById = (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;
  res.json({ message: `Data with id ${id} updated`, data: updatedData });
};

export const deleteServiceById = (req, res) => {
  const id = req.params.id;
  res.json({
    message: `Data with id ${id} deleted`,
  });
};
