import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());          // lets the React app talk to this server
app.use(express.json());  // lets the server read JSON data

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Sloth server is awake 🦥" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});