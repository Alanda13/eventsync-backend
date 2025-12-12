export class AddPointsUseCase {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async execute(userId, pontos) {
    const user = await this.userRepo.findById(userId);
    if (!user) throw new Error("Usuário não encontrado");

    user.pontos += pontos;

    await this.userRepo.update(user);

    return {
      message: `+${pontos} pontos adicionados`,
      total: user.pontos
    };
  }
}
