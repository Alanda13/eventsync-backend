import { Message } from "../../domain/entities/Message.js";

export class SendMessageUseCase {
  constructor(friendshipRepo, messageRepo) {
    this.friendshipRepo = friendshipRepo;
    this.messageRepo = messageRepo;
  }

  async execute(senderId, receiverId, texto) {
    if (!texto || texto.trim() === "")
      throw new Error("A mensagem não pode ser vazia");

    const friendship = await this.friendshipRepo.findBetween(senderId, receiverId);

    if (!friendship || friendship.status !== "accepted")
      throw new Error("Vocês não são amigos");

    const msg = new Message({
      senderId,
      receiverId,
      texto
    });

    await this.messageRepo.save(msg);

    return msg;
  }
}
