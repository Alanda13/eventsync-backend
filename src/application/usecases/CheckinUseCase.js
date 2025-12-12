export class CheckinUseCase {
  constructor(eventRepo, registrationRepo) {
    this.eventRepo = eventRepo;
    this.registrationRepo = registrationRepo;
  }

  async execute(eventoId, registrationId, organizadorId) {
    const event = await this.eventRepo.findById(eventoId);
    if (!event) throw new Error("Evento não encontrado");

    if (event.organizadorId !== organizadorId)
      throw new Error("Você não pode registrar check-ins para este evento");

    const reg = await this.registrationRepo.findById(registrationId);
    if (!reg) throw new Error("Inscrição não encontrada");
    if (reg.eventoId !== eventoId)
      throw new Error("Inscrição não pertence a este evento");

    if (!["aprovada", "confirmada"].includes(reg.status))
      throw new Error("Inscrição ainda não está liberada para check-in");

    if (reg.nCheckinsRealizados >= event.nCheckinsPermitidos)
      throw new Error("Limite de check-ins atingido");

    reg.nCheckinsRealizados++;
    await this.registrationRepo.update(reg);

    return {
      message: "Check-in registrado",
      checkinsRealizados: reg.nCheckinsRealizados
    };
  }
}
