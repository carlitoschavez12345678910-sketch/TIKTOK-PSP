
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "TikTok PSP",
    status: "online",
    version: "1.0.0"
  });
});

app.get("/api/search", (req, res) => {
  const query = req.query.q || "";

  res.json({
    query,
    message: "Buscador preparado",
    results: []
  });
});

app.get("/api/feed", (req, res) => {
  res.json({
    videos: [],
    message: "Feed preparado"
  });
});

app.get("/api/user/:username", (req, res) => {
  res.json({
    username: req.params.username,
    videos: []
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`TikTok PSP server running on ${PORT}`);
});
