import jwt from "jsonwebtoken";
import envsConfig from "../config/envs.config.js";

// normal token
export const generateToken = (payload) => {
  return jwt.sign(payload, envsConfig.SECRET_KEY, { expiresIn: "1h" });
};

export const verifyToken = (token) => {
  return jwt.verify(token, envsConfig.SECRET_KEY);
};

// refresh token
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, envsConfig.REFRESH_SECRET_KEY, { expiresIn: "7d" });
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, envsConfig.REFRESH_SECRET_KEY);
};
