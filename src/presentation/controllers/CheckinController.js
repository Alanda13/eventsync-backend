import { EventRepositoryMemory } from "../../persistence/repositories/EventRepositoryMemory.js";
import { RegistrationRepositoryMemory } from "../../persistence/repositories/RegistrationRepositoryMemory.js";
import { UserRepositoryMemory } from "../../persistence/repositories/UserRepositoryMemory.js";
import { GetRegistrationCardUseCase } from "../../application/usecases/GetRegistrationCardUseCase.js";
import { CheckinUseCase } from "../../application/usecases/CheckinUseCase.js";
import { CheckinController } from "../controllers/CheckinController.js";
import { authMiddleware } from "../middlewares/auth.js";

const eventRepo = new EventRepositoryMemory();
const regRepo = new RegistrationRepositoryMemory();
const userRepo = new UserRepositoryMemory();

export class CheckinController {
  static async getCard(req, res) {
    try {
      const usecase = new GetRegistrationCardUseCase(eventRepo, regRepo, userRepo);
      const result = await usecase.execute(req.params.id, req.user.id);

      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async checkin(req, res) {
    try {
      const { registrationId } = req.body;
      const eventoId = req.params.id;

      const usecase = new CheckinUseCase(eventRepo, regRepo);
      const result = await usecase.execute(eventoId, registrationId, req.user.id);

      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}
// Cartão virtual do participante
router.get("/registrations/:id/card", authMiddleware, CheckinController.getCard);

// Check-in (organizador)
router.post("/events/:id/checkin", authMiddleware, CheckinController.checkin);
