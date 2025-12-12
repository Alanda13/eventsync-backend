export class GetTop10UseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute() {
    const users = this.userRepo.users;

    return users
      .map(u => ({
        id: u.id,
        nome: u.nome,
        pontos: u.pontos
      }))
      .sort((a, b) => b.pontos - a.pontos)
      .slice(0, 10);
  }
}
