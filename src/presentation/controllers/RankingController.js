import { UserRepositoryMemory } from "../../persistence/repositories/UserRepositoryMemory.js";

import { AddPointsUseCase } from "../../application/usecases/AddPointsUseCase.js";
import { GetRankingUseCase } from "../../application/usecases/GetRankingUseCase.js";
import { GetTop10UseCase } from "../../application/usecases/GetTop10UseCase.js";
import { GetUserRankUseCase } from "../../application/usecases/GetUserRankUseCase.js";

const userRepo = new UserRepositoryMemory();

export class RankingController {

  static async addPoints(req, res) {
    try {
      const { pontos } = req.body;
      const usecase = new AddPointsUseCase(userRepo);
      const result = await usecase.execute(req.user.id, pontos);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async ranking(req, res) {
    try {
      const usecase = new GetRankingUseCase(userRepo);
      const result = await usecase.execute();
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async top10(req, res) {
    try {
      const usecase = new GetTop10UseCase(userRepo);
      const result = await usecase.execute();
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async myPosition(req, res) {
    try {
      const usecase = new GetUserRankUseCase(userRepo);
      const result = await usecase.execute(req.user.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

}
