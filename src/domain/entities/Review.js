import { v4 as uuid } from "uuid";

export class Review {
  constructor({
    id,
    eventoId,
    usuarioId,
    rating,
    comentario,
    dataAvaliado
  }) {
    this.id = id ?? uuid();
    this.eventoId = eventoId;
    this.usuarioId = usuarioId;
    this.rating = rating; // 1 a 5
    this.comentario = comentario ?? "";
    this.dataAvaliado = dataAvaliado ?? new Date();
  }
}
