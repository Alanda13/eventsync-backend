import { Registration } from "../../domain/entities/Registration.js";

export class CreateRegistrationUseCase {
  constructor(eventRepo, registrationRepo) {
    this.eventRepo = eventRepo;
    this.registrationRepo = registrationRepo;
  }

  async execute(eventoId, usuarioId) {
    const event = await this.eventRepo.findById(eventoId);
    if (!event) throw new Error("Evento não encontrado");

    // CORREÇÃO: Nome do método deve bater com o RegistrationRepositorySQLite
    const existing = await this.registrationRepo.findByUserIdAndEventId(usuarioId, eventoId);
    if (existing) throw new Error("Você já está inscrito neste evento");

    let status = "pendente";

    if (!event.exigeAprovacao && event.tipo === "gratuito") {
      status = "aprovada";
    }
    if (event.tipo === "pago") {
      status = "aguardando_pagamento";
    }

    const reg = new Registration({
      eventoId,
      usuarioId,
      status
    });

    await this.registrationRepo.create(reg);

    return reg;
  }
}