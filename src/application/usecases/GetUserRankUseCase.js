export class GetUserRankUseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute(userId) {
    const users = this.userRepo.users;

    const ranking = users
      .sort((a, b) => b.pontos - a.pontos)
      .map((u, index) => ({
        id: u.id,
        nome: u.nome,
        pontos: u.pontos,
        posicao: index + 1
      }));

    const userRank = ranking.find(u => u.id === userId);

    if (!userRank)
      throw new Error("Usuário não encontrado");

    return userRank;
  }
}
