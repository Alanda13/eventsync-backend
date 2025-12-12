import { UserRepository } from "../../domain/repositories/UserRepository.js";

export class UserRepositoryMemory extends UserRepository {
  constructor() {
    super();
    this.users = [];
  }

  async create(user) {
    this.users.push(user);
    return user;
  }

  async findByEmail(email) {
    return this.users.find(u => u.email === email);
  }

  async findById(id) {
    return this.users.find(u => u.id === id);
  }
  async update(user) {
    const index = this.users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      this.users[index] = user;
    }
    return user;
  }
}
