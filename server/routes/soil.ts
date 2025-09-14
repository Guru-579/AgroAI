import { RequestHandler } from "express";

export const soilUpload: RequestHandler = async (_req, res) => {
  // In production, parse multipart and run OCR to extract values.
  const values = { pH: 6.8, N: 280, P: 45, K: 220, OrganicCarbon: 0.8 };
  const recommended_crops = ["Paddy", "Maize", "Groundnut"];
  const fertilizers = [
    { name: "Urea", dose: "80 kg/acre" },
    { name: "DAP", dose: "50 kg/acre" },
  ];
  res.json({ values, recommended_crops, fertilizers });
};
