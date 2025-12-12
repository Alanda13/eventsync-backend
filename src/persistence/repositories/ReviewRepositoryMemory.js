import { ReviewRepository } from "../../domain/repositories/ReviewRepository.js";

export class ReviewRepositoryMemory extends ReviewRepository {
  
  constructor() {
    super();
    this.reviews = [];
  }

  async create(review) {
    this.reviews.push(review);
    return review;
  }

  async findByUserAndEvent(usuarioId, eventoId) {
    return this.reviews.find(
      r => r.usuarioId === usuarioId && r.eventoId === eventoId
    );
  }

  async listByEventId(eventoId) {
    return this.reviews.filter(r => r.eventoId === eventoId);
  }

  async update(review) {
    const index = this.reviews.findIndex(r => r.id === review.id);
    if (index !== -1) {
      this.reviews[index] = review;
    }
    return review;
  }

}
