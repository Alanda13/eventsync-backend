import { db } from "../database/sqlite.js";

export class RegistrationRepositorySQLite {
  async create(registration) {
    await db.run(
      `INSERT INTO registrations (id, evento_id, usuario_id, status) VALUES (?, ?, ?, ?)`,
      [
        registration.id, 
        registration.eventoId, 
        registration.usuarioId, 
        registration.status
      ]
    );
    return registration;
  }
  async findByUserIdAndEventId(usuarioId, eventoId) {
    return await db.get(
      `SELECT * FROM registrations WHERE usuario_id = ? AND evento_id = ?`,
      [usuarioId, eventoId]
    );
  }
  async findById(id) {
    return await db.get(`SELECT * FROM registrations WHERE id = ?`, [id]);
  }
async findByEventId(eventoId) {
  return await db.all(
    `SELECT 
        r.id, 
        r.status, 
        r.usuario_id, 
        u.nome, 
        u.email 
     FROM registrations r 
     JOIN users u ON r.usuario_id = u.id 
     WHERE r.evento_id = ?`, 
    [eventoId]
  );
}
  async updateStatus(id, status) {
  const result = await db.run(
    `UPDATE registrations SET status = ? WHERE id = ?`,
    [status, id]
  );
  
  if (result.changes === 0) {
    throw new Error("Nenhuma inscrição encontrada com esse ID para atualizar.");
  }
  return result;
}
  async updateCheckin(id, n_checkins) {
    await db.run(
      `UPDATE registrations SET n_checkins_realizados = ? WHERE id = ?`,
      [n_checkins, id]
    );
  }
async findByUserId(usuarioId) {
  return await db.all(
    `SELECT 
        r.id, 
        r.status, 
        r.evento_id,
        r.timestamp_inscricao,
        e.titulo as evento_titulo, 
        e.local, 
        e.dataInicio
     FROM registrations r 
     JOIN events e ON r.evento_id = e.id 
     WHERE r.usuario_id = ?`, 
    [usuarioId]
  );
}
// para confirmar pagamento
async confirmPayment(id) {
  return await db.run(
    `UPDATE registrations SET status = 'aprovada' WHERE id = ?`,
    [id]
  );
}
async updateStatus(id, status) {
  return await db.run(
    `UPDATE registrations SET status = ? WHERE id = ?`,
    [status, id]
  );
}
}