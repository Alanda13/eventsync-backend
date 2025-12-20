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
    preco REAL DEFAULT 0,  -- Adicione esta linha (REAL é para números decimais)
    exigeAprovacao INTEGER DEFAULT 0,
    organizadorId TEXT,
    FOREIGN KEY (organizadorId) REFERENCES users (id)
  )
`);
await db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    senha TEXT NOT NULL,
    pontos INTEGER DEFAULT 0
  );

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
  );

`);
await db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id TEXT PRIMARY KEY,
    evento_id TEXT NOT NULL,
    usuario_id TEXT NOT NULL,
    status TEXT NOT NULL, -- 'pendente', 'aprovada', 'recusada'
    timestamp_inscricao DATETIME DEFAULT CURRENT_TIMESTAMP,
    n_checkins_realizados INTEGER DEFAULT 0,
    FOREIGN KEY (evento_id) REFERENCES events (id),
    FOREIGN KEY (usuario_id) REFERENCES users (id)
  );
`);
