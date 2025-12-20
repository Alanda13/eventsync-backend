import { EventRepository } from "../../domain/repositories/EventRepository.js";
import { db } from "../database/sqlite.js";

export class EventRepositorySQLite extends EventRepository {
  async create(event) {
    const {
      id,
      titulo,
      descricao,
      local,
      dataInicio,
      dataFim,
      tipo,
      preco,
      exigeAprovacao,
      organizadorId,
    } = event;

    await db.run(
      `
      INSERT INTO events (
        id, titulo, descricao, local, dataInicio, dataFim, tipo,preco, exigeAprovacao, organizadorId
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        id,
        titulo,
        descricao,
        local,
        dataInicio,
        dataFim,
        tipo,
        preco,
        exigeAprovacao ? 1 : 0,
        organizadorId,
      ]
    );

    return event;
  }

  async update(event) {
    await db.run(
      `
      UPDATE events SET
        titulo = ?, descricao = ?, local = ?, dataInicio = ?, dataFim = ?, tipo = ?, exigeAprovacao = ?
      WHERE id = ?
      `,
      [
        event.titulo,
        event.descricao,
        event.local,
        event.dataInicio,
        event.dataFim,
        event.tipo,
        preco,
        event.exigeAprovacao ? 1 : 0,
        event.id,
      ]
    );

    return event;
  }

  async findById(id) {
    // Retornamos um objeto mapeado para garantir que o campo seja 'organizadorId'
    const row = await db.get(`SELECT * FROM events WHERE id = ?`, [id]);
    if (!row) return null;
    return { ...row, exigeAprovacao: !!row.exigeAprovacao };
  }

  async listAll() {
    const events = await db.all(`SELECT * FROM events ORDER BY dataInicio ASC`);
    return events.map(e => ({ ...e, exigeAprovacao: !!e.exigeAprovacao }));
  }

  async listPublic() {
    return await this.listAll();
  }
}