import express from "express";
import cors from "cors";
import { pull } from "./pull";
import { push } from "./push";
import { addClient, removeClient } from "./poke";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/push", push);
app.post("/api/pull", pull);

app.get("/api/poke", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  addClient(res);

  req.on("close", () => {
    removeClient(res);
  });
});
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
