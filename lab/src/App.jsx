import React, { useState } from "react";

const contacts = ["Alice", "Bob", "Charlie", "David", "Emma"];

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`Welcome, ${name}! Your signup is successful.`);
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Left Sidebar */}
      <div
        style={{
          width: "30%",
          backgroundColor: "#f0f0f0",
          padding: "20px",
          borderRight: "2px solid #ddd",
        }}
      >
        <h2>Contacts</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {contacts.map((contact, index) => (
            <li
              key={index}
              style={{
                padding: "10px",
                marginBottom: "5px",
                background: "#fff",
                borderRadius: "5px",
                cursor: "pointer",
                transition: "0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#dfe6e9")}
              onMouseLeave={(e) => (e.target.style.background = "#fff")}
            >
              {contact}
            </li>
          ))}
        </ul>
      </div>

      {/* Right Signup Section */}
      <div style={{ flex: 1, padding: "40px" }}>
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: "300px" }}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginBottom: "10px", padding: "10px" }}
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ marginBottom: "10px", padding: "10px" }}
            required
          />
          <button
            type="submit"
            style={{
              padding: "10px",
              backgroundColor: "#0984e3",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Sign Up
          </button>
        </form>

        {message && <h3 style={{ marginTop: "20px", color: "#2d3436" }}>{message}</h3>}
      </div>
    </div>
  );
}
