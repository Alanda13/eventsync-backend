import { v4 as uuid } from "uuid";

export class Event {
  constructor({
    id,
    organizadorId,
    titulo,
    descricao,
    local,
    dataInicio,
    dataFim,
    preco,
    tipo,
    exigeAprovacao,
    maxInscricoes,
    nCheckinsPermitidos,
    status
  }) {
    this.id = id ?? uuid();
    this.organizadorId = organizadorId;
    this.titulo = titulo;
    this.descricao = descricao;
    this.local = local;
    this.dataInicio = dataInicio;
    this.dataFim = dataFim;
    this.preco = preco ?? 0;
    this.tipo = tipo; // gratuito | pago
    this.exigeAprovacao = exigeAprovacao ?? false;
    this.maxInscricoes = maxInscricoes ?? null;
    this.nCheckinsPermitidos = nCheckinsPermitidos ?? 1;
    this.status = status ?? "rascunho"; // rascunho | publicado | inscricoes_abertas | finalizado
  }
}
