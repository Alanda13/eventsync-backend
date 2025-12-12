import { EventRepository } from "../../domain/repositories/EventRepository.js";

export class EventRepositoryMemory extends EventRepository {
  constructor() {
    super();
    this.events = [];
  }

  async create(event) {
    this.events.push(event);
    return event;
  }

  async update(event) {
    const index = this.events.findIndex(e => e.id === event.id);
    if (index === -1) return null;

    this.events[index] = event;
    return event;
  }

  async findById(id) {
    return this.events.find(e => e.id === id);
  }

  async listAll() {
    return this.events;
  }

  async listPublic() {
    return this.events.filter(e => e.status !== "rascunho");
  }
}
