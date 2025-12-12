export class UpdateEventUseCase {
  constructor(eventRepo) {
    this.eventRepo = eventRepo;
  }

  async execute(eventId, data, userId) {
    const event = await this.eventRepo.findById(eventId);

    if (!event) throw new Error("Evento não encontrado");
    if (event.organizadorId !== userId)
      throw new Error("Você não pode editar este evento");

    Object.assign(event, data);

    await this.eventRepo.update(event);

    return event;
  }
}
