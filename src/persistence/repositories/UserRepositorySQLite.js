import { UserRepository } from "../../domain/repositories/UserRepository.js";
import { db } from "../database/sqlite.js"; 

export class UserRepositorySQLite extends UserRepository {
  async create(user) {
    await db.run(
      `INSERT INTO users (id, nome, email, senha, pontos) VALUES (?, ?, ?, ?, ?)`,
      [
        user.id, 
        user.nome, 
        user.email, 
        user.senhaHash, 
        user.pontos || 0
      ]
    );
    return user;
  }

  async findByEmail(email) {
    const user = await db.get(`SELECT * FROM users WHERE email = ?`, [email]);
    
    if (!user) return null;

    return {
        id: user.id,
        nome: user.nome,
        email: user.email,
        senhaHash: user.senha, 
        pontos: user.pontos
    };
  }

  async findById(id) {
    const user = await db.get(`SELECT * FROM users WHERE id = ?`, [id]);
    
    if (!user) return null;

    return {
        ...user,
        senhaHash: user.senha
    };
  }
}