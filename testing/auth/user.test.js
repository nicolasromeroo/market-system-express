import request from "supertest";
import mongoose from "mongoose";
import app from "../../src/testing-server.js";
import userDao from "../../src/dao/user.dao.js";

import dotenv from "dotenv"

dotenv.config({ path: ".env.test" })

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);
});

afterAll(async () => {
  await mongoose.connection.close();
});

beforeEach(async () => {
  await userDao.deleteMany({});
});

test("Registrar usuario debería devolver 201 y el usuario creado", async () => {
  const response = await request(app)
    .post("/api/auth/register") // 👈 ajusta esta ruta a la real en tu backend
    .send({
      username: "nico",
      email: "nico@gmail.com",
      password: "1234",
    });

  expect(response.statusCode).toBe(201);
  expect(response.body).toHaveProperty("user");
  expect(response.body.user).toHaveProperty("username", "nico");
  expect(response.body.user).toHaveProperty("email", "nico@gmail.com");
});

// Test de login
test("Login usuario debería devolver 200 y un token", async () => {
  // Primero registro al usuario
  await request(app)
    .post("/api/auth/register")
    .send({
      username: "nico",
      email: "nico@gmail.com",
      password: "1234",
    });

  // Luego intento login
  const response = await request(app)
    .post("/api/auth/login") // 👈 ajusta esta ruta a la real en tu backend
    .send({
      email: "nico@gmail.com",
      password: "1234",
    });

  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty("token");
}); 