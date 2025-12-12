import { Friendship } from "../../domain/entities/Friendship.js";

export class SendFriendRequestUseCase {
  constructor(userRepo, friendshipRepo) {
    this.userRepo = userRepo;
    this.friendshipRepo = friendshipRepo;
  }

  async execute(requesterId, receiverId) {
    if (requesterId === receiverId)
      throw new Error("Você não pode enviar solicitação para si mesmo");

    const receiver = await this.userRepo.findById(receiverId);
    if (!receiver) throw new Error("Usuário não encontrado");

    const existing = await this.friendshipRepo.findBetween(requesterId, receiverId);

    if (existing) {
      if (existing.status === "pending")
        throw new Error("Solicitação já enviada");
      if (existing.status === "accepted")
        throw new Error("Vocês já são amigos");
    }

    const friendship = new Friendship({
      requesterId,
      receiverId,
      status: "pending"
    });

    await this.friendshipRepo.create(friendship);

    return {
      message: "Solicitação enviada",
      friendship
    };
  }
}
