import { RequestHandler } from "express";
import { addFeedback } from "../services/dataStore";

export const submitFeedback: RequestHandler = async (req, res) => {
  const { rating, comments } = req.body || {};
  const record = await addFeedback({
    rating,
    comments,
    created_at: new Date().toISOString(),
  });
  res.json({ ok: true, record });
};
