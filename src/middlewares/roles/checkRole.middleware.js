
// middleware para verificar que tipo de role es el usuario
// export const checkRole = (roles) => {
//   return (req, res, next) => {
//     if (!roles.includes(req.user.role)) {
//       return res.status(403).json({ message: 'No tienes permiso para esta operación' });
//     }
//     next();
//   };
// };

export const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    // verifica si el usuario existe y tiene rol
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: 'No autorizado' });
    }

    // verifica si el rol del usuario está en los roles permitidos
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Acceso denegado' });
    }

    next();
  };
};