export class ListMessagesUseCase {
  constructor(friendshipRepo, messageRepo) {
    this.friendshipRepo = friendshipRepo;
    this.messageRepo = messageRepo;
  }

  async execute(userId, friendId) {
    const friendship = await this.friendshipRepo.findBetween(userId, friendId);

    if (!friendship || friendship.status !== "accepted")
      throw new Error("Vocês não são amigos");

    return await this.messageRepo.listBetween(userId, friendId);
  }
}
