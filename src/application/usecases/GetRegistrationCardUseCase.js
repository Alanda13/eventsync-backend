import QRCode from "qrcode";

export class GetRegistrationCardUseCase {
  constructor(eventRepo, registrationRepo, userRepo) {
    this.eventRepo = eventRepo;
    this.registrationRepo = registrationRepo;
    this.userRepo = userRepo;
  }

  async execute(registrationId, userId) {
    const reg = await this.registrationRepo.findById(registrationId);
    if (!reg) throw new Error("Inscrição não encontrada");

    if (reg.usuarioId !== userId)
      throw new Error("Você não pode acessar o cartão de outra pessoa");

    if (!["aprovada", "confirmada"].includes(reg.status))
      throw new Error("Inscrição ainda não liberada para cartão virtual");

    const user = await this.userRepo.findById(userId);
    const event = await this.eventRepo.findById(reg.eventoId);

    const payload = {
      registrationId: reg.id,
      eventId: event.id,
    };

    const qr = await QRCode.toDataURL(JSON.stringify(payload));

    return {
      participante: user.nome,
      evento: event.titulo,
      data: event.dataInicio,
      qr,
      status: reg.status
    };
  }
}
