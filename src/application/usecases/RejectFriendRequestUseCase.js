export class RejectFriendRequestUseCase {
  constructor(friendshipRepo) {
    this.friendshipRepo = friendshipRepo;
  }

  async execute(userId, friendshipId) {
    const friendship = this.friendshipRepo.friendships.find(f => f.id === friendshipId);

    if (!friendship) throw new Error("Solicitação não encontrada");

    if (friendship.receiverId !== userId)
      throw new Error("Você não pode recusar esta solicitação");

    friendship.status = "rejected";

    await this.friendshipRepo.update(friendship);

    return {
      message: "Solicitação recusada",
      friendship
    };
  }
}
