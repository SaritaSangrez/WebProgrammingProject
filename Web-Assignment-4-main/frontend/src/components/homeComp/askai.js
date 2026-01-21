import React, { useState } from "react";
import styles from "./askai.module.css";

function AskAI() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      // call your local Node backend
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: input }),

      });

      const data = await res.json();

    if (data.answer) {
      setResponse(data.answer);
    }
    else {
        setResponse("Error: No AI reply received.");
      }

      // Clear the input
      setInput("");

    } catch (err) {
      console.error(err);
      setResponse("Error: Unable to reach AI server.");
    }

    setLoading(false);
  };

  return (
    <div className={styles.container}>
      <h2>Ask AI</h2>

      <textarea
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br />

      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Thinking..." : "Ask"}
      </button>

      {loading && <p>Loading...</p>}

      {response && (
        <div className={styles.responseBox}>
          <h3>AI Response:</h3>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}

export default AskAI;
