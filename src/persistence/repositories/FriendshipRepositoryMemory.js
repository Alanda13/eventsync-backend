import { FriendshipRepository } from "../../domain/repositories/FriendshipRepository.js";

export class FriendshipRepositoryMemory extends FriendshipRepository {
  constructor() {
    super();
    this.friendships = [];
  }

  async create(friendship) {
    this.friendships.push(friendship);
    return friendship;
  }

  async findBetween(user1, user2) {
    return this.friendships.find(
      f =>
        (f.requesterId === user1 && f.receiverId === user2) ||
        (f.requesterId === user2 && f.receiverId === user1)
    );
  }

  async listFriends(userId) {
    return this.friendships.filter(
      f =>
        f.status === "accepted" &&
        (f.requesterId === userId || f.receiverId === userId)
    );
  }

  async listPending(userId) {
    return this.friendships.filter(
      f => f.receiverId === userId && f.status === "pending"
    );
  }

  async update(friendship) {
    const index = this.friendships.findIndex(f => f.id === friendship.id);
    if (index !== -1) {
      this.friendships[index] = friendship;
    }
    return friendship;
  }

  async delete(id) {
    this.friendships = this.friendships.filter(f => f.id !== id);
  }
}
