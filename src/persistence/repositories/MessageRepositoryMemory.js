import { MessageRepository } from "../../domain/repositories/MessageRepository.js";

export class MessageRepositoryMemory extends MessageRepository {
  constructor() {
    super();
    this.messages = [];
  }

  async save(msg) {
    this.messages.push(msg);
    return msg;
  }

  async listBetween(user1, user2) {
    return this.messages
      .filter(
        m =>
          (m.senderId === user1 && m.receiverId === user2) ||
          (m.senderId === user2 && m.receiverId === user1)
      )
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  }
}
