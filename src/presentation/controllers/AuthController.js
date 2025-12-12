import { RegisterUserUseCase } from "../../application/usecases/RegisterUserUseCase.js";
import { LoginUserUseCase } from "../../application/usecases/LoginUserUseCase.js";

import { UserRepositoryMemory } from "../../persistence/repositories/UserRepositoryMemory.js";

const userRepo = new UserRepositoryMemory();

export class AuthController {
  static async register(req, res) {
    try {
      const usecase = new RegisterUserUseCase(userRepo);
      const result = await usecase.execute(req.body);
      return res.status(201).json({ message: "Usuário registrado", result });
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async login(req, res) {
    try {
      const usecase = new LoginUserUseCase(userRepo);
      const result = await usecase.execute(req.body);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}
