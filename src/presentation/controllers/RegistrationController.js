import { CreateRegistrationUseCase } from "../../application/usecases/CreateRegistrationUseCase.js";
import { ApproveRegistrationUseCase } from "../../application/usecases/ApproveRegistrationUseCase.js";
import { RejectRegistrationUseCase } from "../../application/usecases/RejectRegistrationUseCase.js";
import { ListRegistrationsUseCase } from "../../application/usecases/ListRegistrationsUseCase.js";
import { EventRepositorySQLite } from "../../persistence/repositories/EventRepositorySQLite.js";
import { RegistrationRepositorySQLite } from "../../persistence/repositories/RegistrationRepositorySQLite.js";

const eventRepo = new EventRepositorySQLite();
const regRepo = new RegistrationRepositorySQLite();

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
      const { id } = req.params; // Captura o ID da rota /registrations/:id/approve
      
      if (!id) {
        return res.status(400).json({ error: "ID da inscrição é obrigatório" });
      }

      // Atualiza diretamente no repositório SQLite
      await regRepo.updateStatus(id, 'aprovada');

      // Opcional: Adicionar pontos de ranking ao aprovar (Gamificação)
      return res.json({ message: "Inscrição aprovada com sucesso!" });
    } catch (e) {
      console.error("Erro ao aprovar inscrição:", e.message);
      return res.status(400).json({ error: e.message });
    }
  }

  static async reject(req, res) {
    try {
      const { id } = req.params; // Captura o ID da rota /registrations/:id/reject

      if (!id) {
        return res.status(400).json({ error: "ID da inscrição é obrigatório" });
      }

      await regRepo.updateStatus(id, 'recusada');

      return res.json({ message: "Inscrição recusada com sucesso!" });
    } catch (e) {
      console.error("Erro ao recusar inscrição:", e.message);
      return res.status(400).json({ error: e.message });
    }
  }
  //ajustes para aprecer sol pendentes
static async list(req, res) {
  try {
    const { eventoId } = req.params;
    const result = await regRepo.findByEventId(eventoId);
    
    return res.json(result);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
static async listMyRegistrations(req, res) {
  try {
    const result = await regRepo.findByUserId(req.user.id);
    return res.json(result);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
static async confirmPayment(req, res) {
  try {
    const { id } = req.params;
    await regRepo.updateStatus(id, 'aprovada');

    return res.json({ message: "Pagamento confirmado e inscrição aprovada!" });
  } catch (e) {
    console.error("Erro ao confirmar pagamento:", e.message);
    return res.status(400).json({ error: e.message });
  }
}
}
