import { verifyToken } from "../utils/jwt.js"

export const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ msg: "No autorizado: Token no proporcionado o mal formado" });
    }
    const token = authHeader.split(' ')[1]
    try {
        const decoded = verifyToken(token)

        req.user = decoded

        next()
    } catch (err) {
        return res.status(401).json({ msg: "Error en la autenticación: ", err})
    }
}