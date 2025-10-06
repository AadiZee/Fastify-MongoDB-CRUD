import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controllers/user.controller.js";
import { authHandler } from "../hooks/auth.hook.js";
import { createUserSchema } from "../validations/user.validation.js";

const userRoutes = (fastify, options) => {
  fastify.post("/api/users", { schema: createUserSchema }, createUser);
  fastify.get("/api/users", getAllUsers);
  fastify.get("/api/users/:id", { preHandler: authHandler }, getUserById);
  fastify.put("/api/users/:id", { preHandler: authHandler }, updateUser);
  fastify.delete("/api/users/:id", { preHandler: authHandler }, deleteUser);
};

export default userRoutes;
