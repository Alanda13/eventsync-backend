export class GetEventByIdUseCase {
  constructor(eventRepository) {
    this.eventRepository = eventRepository;
  }

  async execute(id) {
    const event = await this.eventRepository.findById(id);

    if (!event) {
      throw new Error("Evento não encontrado");
    }

    return event;
  }
}
