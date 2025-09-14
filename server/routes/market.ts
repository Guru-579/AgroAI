import { RequestHandler } from "express";
import { getMarketPrices, upsertMarketPrices } from "../services/dataStore";

export const marketPrices: RequestHandler = async (_req, res) => {
  const items = await getMarketPrices();
  if (!items || items.length === 0) {
    const sample = [
      {
        crop: "Paddy",
        price: 1500,
        mandi: "Guntur",
        date: new Date().toISOString(),
      },
      {
        crop: "Maize",
        price: 1200,
        mandi: "Vijayawada",
        date: new Date().toISOString(),
      },
    ];
    await upsertMarketPrices(sample);
    return res.json({ items: sample });
  }
  res.json({ items });
};
