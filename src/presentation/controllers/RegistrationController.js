import { EventRepositoryMemory } from "../../persistence/repositories/EventRepositoryMemory.js";
import { RegistrationRepositoryMemory } from "../../persistence/repositories/RegistrationRepositoryMemory.js";

import { CreateRegistrationUseCase } from "../../application/usecases/CreateRegistrationUseCase.js";
import { ApproveRegistrationUseCase } from "../../application/usecases/ApproveRegistrationUseCase.js";
import { RejectRegistrationUseCase } from "../../application/usecases/RejectRegistrationUseCase.js";
import { ListRegistrationsUseCase } from "../../application/usecases/ListRegistrationsUseCase.js";

const eventRepo = new EventRepositoryMemory();
const regRepo = new RegistrationRepositoryMemory();

export class RegistrationController {
  static async register(req, res) {
    try {
      const usecase = new CreateRegistrationUseCase(eventRepo, regRepo);
      const result = await usecase.execute(req.params.eventoId, req.user.id);
      return res.status(201).json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async approve(req, res) {
    try {
      const usecase = new ApproveRegistrationUseCase(eventRepo, regRepo);
      const result = await usecase.execute(req.params.id, req.user.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async reject(req, res) {
    try {
      const usecase = new RejectRegistrationUseCase(eventRepo, regRepo);
      const result = await usecase.execute(req.params.id, req.user.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async list(req, res) {
    try {
      const usecase = new ListRegistrationsUseCase(regRepo);
      const result = await usecase.execute(req.params.eventoId);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}
