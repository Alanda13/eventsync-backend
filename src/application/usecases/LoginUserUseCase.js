import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../../shared/config/env.js";

export class LoginUserUseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute({ email, senha }) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new Error("Credenciais inválidas");

    const ok = await bcrypt.compare(senha, user.senhaHash);
    if (!ok) throw new Error("Credenciais inválidas");

    const token = jwt.sign(
      { email: user.email },
      env.JWT_SECRET,
      { expiresIn: env.TOKEN_EXPIRES_IN, subject: user.id }
    );

    return { user, token };
  }
}
