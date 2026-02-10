import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [msg, setMsg] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:8000/api/hello")
      .then((r) => r.json())
      .then((data) => setMsg(data.message))
      .catch(() => setMsg("Failed to reach API"));
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Provider Network Optimizer</h1>
      <p>API says: {msg}</p>
    </div>
  );
}

export default App;

