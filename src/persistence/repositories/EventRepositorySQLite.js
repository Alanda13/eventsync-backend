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
      exigeAprovacao,
      organizadorId,
    } = event;

    await db.run(
      `
      INSERT INTO events (
        id,
        titulo,
        descricao,
        local,
        dataInicio,
        dataFim,
        tipo,
        exigeAprovacao,
        organizadorId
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
        titulo = ?,
        descricao = ?,
        local = ?,
        dataInicio = ?,
        dataFim = ?,
        tipo = ?,
        exigeAprovacao = ?
      WHERE id = ?
      `,
      [
        event.titulo,
        event.descricao,
        event.local,
        event.dataInicio,
        event.dataFim,
        event.tipo,
        event.exigeAprovacao ? 1 : 0,
        event.id,
      ]
    );

    return event;
  }

  async findById(id) {
    const event = await db.get(
      `SELECT * FROM events WHERE id = ?`,
      [id]
    );

    return event || null;
  }

  async listAll() {
    const events = await db.all(
      `SELECT * FROM events ORDER BY dataInicio ASC`
    );

    return events;
  }

  async listPublic() {
    // ⚠️ IMPORTANTE:
    // por enquanto NÃO filtra nada
    // isso evita erro de coluna inexistente (status, publicado, etc)
    const events = await db.all(
      `SELECT * FROM events ORDER BY dataInicio ASC`
    );

    return events;
  }
}
