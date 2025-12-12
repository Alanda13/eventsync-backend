import { v4 as uuid } from "uuid";

export class User {
  constructor({ id, nome, email, senhaHash, cidade, visibilidade, foto, pontos }) {
    this.id = id ?? uuid();
    this.nome = nome;
    this.email = email;
    this.senhaHash = senhaHash;
    this.cidade = cidade ?? null;
    this.visibilidade = visibilidade ?? true;
    this.foto = foto ?? null;
    this.pontos = pontos ?? 0;   
  }
}
