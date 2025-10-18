import React, { useState } from "react";

function App() {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currencies = ["USD", "INR", "EUR", "GBP", "JPY", "AUD", "CAD"];

  const handleConvert = async () => {
    if (!amount) {
      setError("Please enter an amount");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8080/api/currency/convert?from=${from}&to=${to}&amount=${amount}`
      );
      const data = await response.json();
      setResult(data.convertedValue || data);
    } catch (err) {
      setError("⚠️ Backend not running or invalid input");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>💱 Currency Converter</h1>

      <div style={styles.card}>
        <div style={styles.row}>
          <label style={styles.label}>From:</label>
          <select value={from} onChange={(e) => setFrom(e.target.value)} style={styles.select}>
            {currencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.row}>
          <label style={styles.label}>To:</label>
          <select value={to} onChange={(e) => setTo(e.target.value)} style={styles.select}>
            {currencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.row}>
          <label style={styles.label}>Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            style={styles.input}
          />
        </div>

        <button
          onClick={handleConvert}
          style={styles.button}
          onMouseEnter={(e) => (e.target.style.background = "#45a049")}
          onMouseLeave={(e) => (e.target.style.background = "#4CAF50")}
        >
          {loading ? "Converting..." : "Convert"}
        </button>

        {error && <p style={styles.error}>{error}</p>}
        {result !== null && !error && (
          <p style={styles.result}>
            💰 {amount} {from} = <strong>{result}</strong> {to}
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    textAlign: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  heading: {
    color: "#fff",
    fontSize: "2.5rem",
    marginBottom: "30px",
    textShadow: "2px 2px 5px rgba(0,0,0,0.3)",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    padding: "40px 50px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    width: "350px",
  },
  row: {
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontWeight: "600",
    fontSize: "1rem",
  },
  select: {
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    width: "120px",
  },
  input: {
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "120px",
    fontSize: "1rem",
  },
  button: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
    width: "100%",
    marginTop: "10px",
    transition: "0.3s ease",
  },
  error: {
    color: "red",
    marginTop: "15px",
    fontWeight: "bold",
  },
  result: {
    marginTop: "20px",
    fontSize: "1.3rem",
    color: "#333",
    fontWeight: "500",
  },
};

export default App;
