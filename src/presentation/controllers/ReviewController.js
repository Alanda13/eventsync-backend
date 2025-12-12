import { EventRepositoryMemory } from "../../persistence/repositories/EventRepositoryMemory.js";
import { RegistrationRepositoryMemory } from "../../persistence/repositories/RegistrationRepositoryMemory.js";
import { ReviewRepositoryMemory } from "../../persistence/repositories/ReviewRepositoryMemory.js";

import { CreateReviewUseCase } from "../../application/usecases/CreateReviewUseCase.js";
import { ListReviewsUseCase } from "../../application/usecases/ListReviewsUseCase.js";

const eventRepo = new EventRepositoryMemory();
const regRepo = new RegistrationRepositoryMemory();
const reviewRepo = new ReviewRepositoryMemory();

export class ReviewController {
  static async create(req, res) {
    try {
      const { rating, comentario } = req.body;
      const eventoId = req.params.id;

      const usecase = new CreateReviewUseCase(eventRepo, regRepo, reviewRepo);

      const result = await usecase.execute(
        eventoId,
        req.user.id,
        rating,
        comentario
      );

      return res.status(201).json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async list(req, res) {
    try {
      const usecase = new ListReviewsUseCase(reviewRepo);
      const result = await usecase.execute(req.params.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}
