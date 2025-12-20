import { CreateEventUseCase } from "../../application/usecases/CreateEventUseCase.js";
import { UpdateEventUseCase } from "../../application/usecases/UpdateEventUseCase.js";
import { ListEventsUseCase } from "../../application/usecases/ListEventsUseCase.js";
import { eventRepo } from "../../persistence/repositories/index.js";
import { CreateEventDTO } from "../../application/dto/CreateEventDTO.js";

export class EventController {
  static async create(req, res) {
    try {
      const data = CreateEventDTO.parse(req.body);
      const usecase = new CreateEventUseCase(eventRepo);
      // Passamos req.user.id que é o ID do organizador logado
      const result = await usecase.execute(data, req.user.id);
      return res.status(201).json(result);
    } catch (e) {
      if (e.errors) return res.status(400).json({ error: "Erro de validação", details: e.errors });
      return res.status(400).json({ error: e.message });
    }
  }

  static async update(req, res) {
    try {
      const usecase = new UpdateEventUseCase(eventRepo);
      const result = await usecase.execute(req.params.id, req.body, req.user.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async list(req, res) {
    try {
      const usecase = new ListEventsUseCase(eventRepo);
      const result = await usecase.execute();
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async findById(req, res) {
    try {
      const event = await eventRepo.findById(req.params.id);
      if (!event) return res.status(404).json({ error: "Evento não encontrado" });
      return res.json(event);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}