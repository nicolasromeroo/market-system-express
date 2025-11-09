import { verifyToken } from "../../utils/jwt.js";

export const isAdmin = (req, res, next) => {
  const tokenHeader = req.headers.authorization;
  if (!tokenHeader) {
    return res.status(401).json({ msg: "Acceso denegado: no se envió token." });
  }

  const token = tokenHeader.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Acceso denegado." });

  try {
    const decoded = verifyToken(token);

    if (decoded.role !== "admin") {
      return res
        .status(403)
        .json({ msg: "Acceso denegado: sólo administradores." });
    }

    next();
  } catch (err) {
    res.status(403).json({ msg: "Token inválido." });
  }
};
