export class RejectRegistrationUseCase {
  constructor(eventRepo, registrationRepo) {
    this.eventRepo = eventRepo;
    this.registrationRepo = registrationRepo;
  }

  async execute(regId, userId) {
    const reg = await this.registrationRepo.findById(regId);
    if (!reg) throw new Error("Inscrição não encontrada");

    const event = await this.eventRepo.findById(reg.eventoId);
    if (!event) throw new Error("Evento não encontrado");

    if (event.organizadorId !== userId)
      throw new Error("Você não pode recusar inscrições deste evento");

    reg.status = "recusada";

    await this.registrationRepo.update(reg);

    return reg;
  }
}
