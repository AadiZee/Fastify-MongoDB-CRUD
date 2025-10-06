import Fastify from "fastify";
import fastifyMongodb from "@fastify/mongodb";
import userRoutes from "./src/routes/user.routes.js";

const fastify = Fastify({
  logger: true,
});

fastify.register(fastifyMongodb, {
  forceClose: true,
  url: process.env.DB_URL,
});

fastify.register(userRoutes);

fastify.get("/", (request, reply) => {
  reply.send({ hello: "World" });
});

const PORT = process.env.PORT || 4011;

fastify.listen({ port: PORT }, (error, address) => {
  fastify.log.info(`Server running on ${address}`);
  if (error) {
    fastify.log.error("Error starting server", error);
    process.exit(1);
  }
});
