"use client";

import { useState } from "react";

export default function HelloBox() {
  const [name, setName] = useState("");

  return (
    <div
      style={{ padding: "16px", border: "1px solid #eee", borderRadius: 12 }}
    >
      <h2 style={{ margin: 0, marginBottom: 8 }}>Hello Component</h2>
      <label style={{ display: "block", marginBottom: 6 }}>Your name:</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type here…"
        style={{
          padding: "8px 10px",
          borderRadius: 8,
          border: "1px solid #ddd",
        }}
      />
      <p style={{ marginTop: 10 }}>
        {name ? `Nice to meet you, ${name}!` : "👋 Type your name above."}
      </p>
    </div>
  );
}
