import bcrypt from "bcrypt";
import { User } from "../../domain/entities/User.js";

export class RegisterUserUseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute({ nome, email, senha }) {
    const exist = await this.userRepo.findByEmail(email);
    if (exist) {
      throw new Error("E-mail já cadastrado");
    }
    const hash = await bcrypt.hash(senha, 10);

    const user = new User({
        nome,
        email,
        senhaHash: hash,
    });
    await this.userRepo.create(user);
    
    return {
        id: user.id,
        nome: user.nome,
        email: user.email
    };
  }
}