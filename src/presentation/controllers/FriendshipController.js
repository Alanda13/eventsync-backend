
import { FriendshipRepositoryMemory } from "../../persistence/repositories/FriendshipRepositoryMemory.js";

import { SendFriendRequestUseCase } from "../../application/usecases/SendFriendRequestUseCase.js";
import { AcceptFriendRequestUseCase } from "../../application/usecases/AcceptFriendRequestUseCase.js";
import { RejectFriendRequestUseCase } from "../../application/usecases/RejectFriendRequestUseCase.js";
import { UserRepositorySQLite } from "../../persistence/repositories/UserRepositorySQLite.js";

const userRepo = new UserRepositorySQLite();
const friendshipRepo = new FriendshipRepositoryMemory();

export class FriendshipController {

  static async send(req, res) {
    try {
      const usecase = new SendFriendRequestUseCase(userRepo, friendshipRepo);
      const result = await usecase.execute(req.user.id, req.params.id);
      return res.status(201).json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async accept(req, res) {
    try {
      const usecase = new AcceptFriendRequestUseCase(friendshipRepo);
      const result = await usecase.execute(req.user.id, req.params.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async reject(req, res) {
    try {
      const usecase = new RejectFriendRequestUseCase(friendshipRepo);
      const result = await usecase.execute(req.user.id, req.params.id);
      return res.json(result);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async listFriends(req, res) {
    try {
      const friends = await friendshipRepo.listFriends(req.user.id);
      return res.json(friends);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async listPending(req, res) {
    try {
      const pending = await friendshipRepo.listPending(req.user.id);
      return res.json(pending);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }
}
