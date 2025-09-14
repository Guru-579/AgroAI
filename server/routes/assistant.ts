import { RequestHandler } from "express";

export const assistantQuery: RequestHandler = async (req, res) => {
  const { query, lang } = req.body || {};
  const base = `For ${query || "your query"}, consider timely irrigation, monitor pests, and use region-appropriate fertilizers.`;
  const localized =
    lang === "te"
      ? "మీ పంటకు తగిన ఎరువులు వాడండి, కీటకాలను పరిశీలించండి."
      : lang === "hi"
        ? "फसल के लिए उपयुक्त उर्वरक का उपयोग करें और कीटों पर नज़र रखें।"
        : base;
  res.json({ answer: localized });
};
