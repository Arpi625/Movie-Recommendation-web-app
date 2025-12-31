import Fastify from "fastify";
import dotenv from "dotenv";
import recommendRoutes from "./routes/recommend.js"; // 👈 WRITE IT HERE

dotenv.config();

const fastify = Fastify({ logger: true });

// register routes
fastify.register(recommendRoutes);

// start server
fastify.listen({ port: 3001, host: "0.0.0.0" }, () => {
  console.log("Backend running at http://localhost:3001");
});

