import { RegistrationRepository } from "../../domain/repositories/RegistrationRepository.js";

export class RegistrationRepositoryMemory extends RegistrationRepository {
  constructor() {
    super();
    this.registrations = [];
  }

  async create(reg) {
    this.registrations.push(reg);
    return reg;
  }

  async findByUserAndEvent(usuarioId, eventoId) {
    return this.registrations.find(
      r => r.usuarioId === usuarioId && r.eventoId === eventoId
    );
  }

  async findById(id) {
    return this.registrations.find(r => r.id === id);
  }

  async listByEventId(eventoId) {
    return this.registrations.filter(r => r.eventoId === eventoId);
  }

  async update(reg) {
    const index = this.registrations.findIndex(x => x.id === reg.id);
    if (index !== -1) {
      this.registrations[index] = reg;
    }
    return reg;
  }
}
