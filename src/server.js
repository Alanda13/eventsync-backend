import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { router } from "./presentation/routes/index.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", router);

const PORT = process.env.PORT || 3333;

import { initDatabase } from "./persistence/database/init.js";

await initDatabase();

app.listen(PORT, () => {
  console.log(`🔥 EventSync API rodando na porta ${PORT}`);
});
