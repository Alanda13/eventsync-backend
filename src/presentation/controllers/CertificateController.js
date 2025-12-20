import { EventRepositoryMemory } from "../../persistence/repositories/EventRepositoryMemory.js";
import { RegistrationRepositoryMemory } from "../../persistence/repositories/RegistrationRepositoryMemory.js";

import { GenerateCertificateUseCase } from "../../application/usecases/GenerateCertificateUseCase.js";

import fs from "fs";
import path from "path";
import { UserRepositorySQLite } from "../../persistence/repositories/UserRepositorySQLite.js";
// E não esqueça de mudar a instância:
const userRepo = new UserRepositorySQLite();

const eventRepo = new EventRepositoryMemory();
const regRepo = new RegistrationRepositoryMemory();
export class CertificateController {
  static async generate(req, res) {
    try {
      const usecase = new GenerateCertificateUseCase(eventRepo, regRepo, userRepo);
      const result = await usecase.execute(req.params.id, req.user.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async download(req, res) {
    try {
      const filePath = path.resolve("certificados", `${req.params.codigo}.pdf`);
      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: "Certificado não encontrado" });
      }
      res.sendFile(filePath);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}
