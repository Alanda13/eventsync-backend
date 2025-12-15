export class ListEventsUseCase {
  constructor(eventRepo) {
    this.eventRepo = eventRepo;
  }

  async execute() {
    return await this.eventRepo.listAll();
  }
}
