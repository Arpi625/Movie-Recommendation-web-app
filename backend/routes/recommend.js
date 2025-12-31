import db from "../db/db.js";

export default async function (fastify) {
  fastify.post("/recommend", async (request, reply) => {
    const { userInput } = request.body;

    // Mocked movie recommendations
    const recommendations = [
      "Wonder Woman",
      "Mad Max: Fury Road",
      "Atomic Blonde",
      "Captain Marvel",
      "The Old Guard"
    ];

    // Save to SQLite
    db.run(
      "INSERT INTO recommendations (user_input, recommended_movies) VALUES (?, ?)",
      [userInput, JSON.stringify(recommendations)]
    );

    return { recommendations };
  });
}
