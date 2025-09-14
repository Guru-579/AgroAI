import { RequestHandler } from "express";
import { signJWT } from "../utils/jwt";
import { saveUser } from "../services/dataStore";

const SECRET = process.env.JWT_SECRET || "dev-secret";

export const login: RequestHandler = async (req, res) => {
  const { name, phone, preferred_language } = req.body || {};
  const user = await saveUser({
    id: phone || undefined,
    name,
    phone,
    preferred_language,
  });
  const token = signJWT(
    { sub: user.id, name: user.name, lang: user.preferred_language },
    SECRET,
    60 * 60 * 24 * 7,
  );
  res.json({ token, user });
};
