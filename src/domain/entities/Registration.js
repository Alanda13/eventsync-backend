import { v4 as uuid } from "uuid";

export class Registration {
  constructor({
    id,
    eventoId,
    usuarioId,
    status,
    timestampInscricao,
    timestampPagamento,
    nCheckinsRealizados
  }) {
    this.id = id ?? uuid();
    this.eventoId = eventoId;
    this.usuarioId = usuarioId;
    this.status = status ?? "pendente"; // pendente | aprovada | recusada | aguardando_pagamento | confirmada
    this.timestampInscricao = timestampInscricao ?? new Date();
    this.timestampPagamento = timestampPagamento ?? null;
    this.nCheckinsRealizados = nCheckinsRealizados ?? 0;
  }
}
