export class ListReviewsUseCase {
  constructor(reviewRepo) {
    this.reviewRepo = reviewRepo;
  }

  async execute(eventoId) {
    return this.reviewRepo.listByEventId(eventoId);
  }
}
