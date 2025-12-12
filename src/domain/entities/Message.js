import { v4 as uuid } from "uuid";

export class Message {
  constructor({
    id,
    senderId,
    receiverId,
    texto,
    timestamp
  }) {
    this.id = id ?? uuid();
    this.senderId = senderId;
    this.receiverId = receiverId;
    this.texto = texto;
    this.timestamp = timestamp ?? new Date();
  }
}
