import sqlite3 from "sqlite3";
import { open } from "sqlite";

export const db = await open({
  filename: "./database.sqlite",
  driver: sqlite3.Database
});

// cria tabela se não existir
await db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    titulo TEXT NOT NULL,
    descricao TEXT NOT NULL,
    local TEXT NOT NULL,
    dataInicio TEXT NOT NULL,
    dataFim TEXT NOT NULL,
    tipo TEXT NOT NULL,
    exigeAprovacao INTEGER,
    organizadorId TEXT NOT NULL
  )
`);
