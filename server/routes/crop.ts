import { RequestHandler } from "express";

export const uploadCropImage: RequestHandler = async (_req, res) => {
  // In prod, run image model to detect disease/pest
  const result = {
    detected_disease: "Early Blight",
    severity: "moderate",
    treatment: { organic: "Neem oil", chemical: "Mancozeb" },
  };
  res.json(result);
};
