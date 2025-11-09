 export const isOperator = (req, res, next) => {
    if (req.user && req.user.role === 'operator') {
        next()
    } else {
        return res.status(403).json({ msg: "Acceso denegado: sólo operadores."})
    }
 }