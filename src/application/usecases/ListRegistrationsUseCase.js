export class ListRegistrationsUseCase {
  constructor(registrationRepo) {
    this.registrationRepo = registrationRepo;
  }

  async execute(eventoId) {
    return this.registrationRepo.listByEventId(eventoId);
  }
}
