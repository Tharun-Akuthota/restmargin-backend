import "dotenv/config";
import jwt from "jsonwebtoken";
import { TokenPayload } from "../types/auth";
const JWT_SECRET = process.env.JWT_SECRET || "secretkey";

export const generateToken = (
  payload: Pick<TokenPayload, "userId" | "restaurantId">,
) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
};

export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
};
