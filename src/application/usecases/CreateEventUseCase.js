import { Event } from "../../domain/entities/Event.js";

export class CreateEventUseCase {
  constructor(eventRepo) {
    this.eventRepo = eventRepo;
  }

  async execute(data, userId) {
    const event = new Event({
      ...data,
      organizadorId: userId,
    });

    await this.eventRepo.create(event);

    return event;
  }
}
