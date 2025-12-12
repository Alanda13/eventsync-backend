export class ListEventsUseCase {
  constructor(eventRepo) {
    this.eventRepo = eventRepo;
  }

  async execute() {
    return this.eventRepo.listPublic();
  }
}
