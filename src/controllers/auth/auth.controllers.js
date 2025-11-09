import refreshTokenDao from "../../dao/auth/refreshToken.dao.js";
import userDao from "../../dao/auth/user.dao.js";
import RefreshToken from "../../models/refreshToken.model.js";
import { comparePassword, hashPassword } from "../../utils/hashPassword.js";
import {
  generateRefreshToken,
  generateToken,
  verifyRefreshToken,
} from "../../utils/jwt.js";

export const register = async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    if (!username || !email || !password) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    const existingUser = await userDao.getByEmail(email);
    if (existingUser)
      return console.log(
        "Usuario existente en la base de datos, inicie sesión."
      );

    const hashedPassword = await hashPassword(password);

    const user = await userDao.create({
      username,
      email,
      password: hashedPassword,
      role,
    });

    const token = generateToken({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });

    const refreshToken = generateRefreshToken({ id: user._id });

    // dejo registrado el token refresh en la colección
    const refreshTokenDoc = new RefreshToken({
      userId: user._id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return res.status(200).json({ user, token, refreshToken });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ msg: "Error al crear usuario: ", err });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await userDao.getByUsername(username);
    if (!user) return console.log("Usuario inexistente, regístrese nuevamente");

    const token = generateToken({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
    
    const refreshToken = generateRefreshToken({ id: user._id });

    const refreshTokenDoc = new RefreshToken({
      userId: user._id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    await refreshTokenDoc.save();

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch)
      return res.status(401).json({ msg: "Credenciales inválidas" });

    return res
      .status(200)
      .json({ msg: "Usuario logueado con éxito", token, refreshToken });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ msg: "Error al iniciar sesión: ", err });
  }
};

export const profile = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await userDao.getById(id);

    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ msg: "Error al obtener usuario: ", err });
  }
};

export const updateUser = async (req, res) => {
  const { username, email, password, role } = req.body;
  const { id } = req.params;
  try {
    const user = await userDao.update(id, {
      username,
      email,
      password,
      role,
    });

    return res.status(200).json({ msg: "Usuario actualizado", user });
  } catch (err) {
    return res.status(500).json({ msg: "Error al actualizar usuario: ", err });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await userDao.delete(id);

    return res.status(200).json({ msg: "Usuario eliminado", user });
  } catch (err) {
    return res.status(500).json({ msg: "Error al obtener usuario: ", err });
  }
};

// refresh token
export const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  try {
    // agregar validación
    console.log("REFRESH TOKEN RECIBIDO:", refreshToken);

    // verificar firma y exp
    const payload = verifyRefreshToken(refreshToken);

    // verificar si existe en la coleccion
    const storedToken = await refreshTokenDao.storedToken({
      token: refreshToken,
      userId: payload.id,
    });

    // generar nuevo token
    const newToken = generateToken({ id: payload.id });

    res.status(200).json({ token: newToken });
  } catch (err) {
    console.error(err);
    res.status(403).json({ msg: "Token inválido o expirado" });
  }
};
