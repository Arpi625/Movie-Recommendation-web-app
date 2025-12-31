import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!input) return;

    setLoading(true);
    setMovies([]);

    try {
      const response = await fetch("http://localhost:3001/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userInput: input }),
      });

      const data = await response.json();
      setMovies(data.recommendations);
    } catch (error) {
      alert("Error fetching recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🎬 Movie Recommendation App</h1>

      <input
        type="text"
        placeholder="Enter movie preference (e.g. action with strong female lead)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "400px", padding: "10px" }}
      />

      <br /><br />

      <button onClick={getRecommendations} style={{ padding: "10px 20px" }}>
        Get Recommendations
      </button>

      {loading && <p>Loading...</p>}

      <ul>
        {movies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
