import { FriendshipRepositoryMemory } from "../../persistence/repositories/FriendshipRepositoryMemory.js";
import { MessageRepositoryMemory } from "../../persistence/repositories/MessageRepositoryMemory.js";

import { SendMessageUseCase } from "../../application/usecases/SendMessageUseCase.js";
import { ListMessagesUseCase } from "../../application/usecases/ListMessagesUseCase.js";

const friendshipRepo = new FriendshipRepositoryMemory();
const messageRepo = new MessageRepositoryMemory();

export class MessageController {

  static async send(req, res) {
    try {
      const { texto } = req.body;
      const friendId = req.params.id;

      const usecase = new SendMessageUseCase(friendshipRepo, messageRepo);
      const msg = await usecase.execute(req.user.id, friendId, texto);

      return res.status(201).json(msg);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

  static async list(req, res) {
    try {
      const friendId = req.params.id;

      const usecase = new ListMessagesUseCase(friendshipRepo, messageRepo);
      const msgs = await usecase.execute(req.user.id, friendId);

      return res.json(msgs);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  }

}
