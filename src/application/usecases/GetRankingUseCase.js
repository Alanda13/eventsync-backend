export class GetRankingUseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute() {
    const users = this.userRepo.users;

    const ranking = users
      .map(u => ({
        id: u.id,
        nome: u.nome,
        pontos: u.pontos
      }))
      .sort((a, b) => b.pontos - a.pontos);

    return ranking;
  }
}
