import { Review } from "../../domain/entities/Review.js";

export class CreateReviewUseCase {
  constructor(eventRepo, registrationRepo, reviewRepo) {
    this.eventRepo = eventRepo;
    this.registrationRepo = registrationRepo;
    this.reviewRepo = reviewRepo;
  }

  async execute(eventoId, usuarioId, rating, comentario) {
    const event = await this.eventRepo.findById(eventoId);
    if (!event) throw new Error("Evento não encontrado");

    if (rating < 1 || rating > 5)
      throw new Error("A nota deve ser entre 1 e 5");

    const reg = await this.registrationRepo.findByUserAndEvent(usuarioId, eventoId);
    if (!reg) throw new Error("Você não participou deste evento");

    if (!["aprovada", "confirmada"].includes(reg.status))
      throw new Error("Sua inscrição não está aprovada");

    if (reg.nCheckinsRealizados < event.nCheckinsPermitidos)
      throw new Error("Você não completou o mínimo de check-ins para avaliar");

    const existing = await this.reviewRepo.findByUserAndEvent(usuarioId, eventoId);
    if (existing)
      throw new Error("Você já avaliou este evento");

    const review = new Review({
      eventoId,
      usuarioId,
      rating,
      comentario
    });

    await this.reviewRepo.create(review);

    // Atualiza a média do evento
    const allReviews = await this.reviewRepo.listByEventId(eventoId);
    const media = allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length;

    event.mediaAvaliacoes = media;

    return {
      message: "Avaliação registrada com sucesso",
      mediaAtual: media,
      review
    };
  }
}
