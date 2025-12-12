import { v4 as uuid } from "uuid";

export class Friendship {
  constructor({
    id,
    requesterId,
    receiverId,
    status,
    createdAt
  }) {
    this.id = id ?? uuid();
    this.requesterId = requesterId;
    this.receiverId = receiverId;
    this.status = status ?? "pending"; // pending, accepted, rejected, canceled
    this.createdAt = createdAt ?? new Date();
  }
}
