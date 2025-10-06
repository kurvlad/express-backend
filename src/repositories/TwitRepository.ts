import { Twit } from "@/models/Twit";

// repository-  общение с бд

export class TwitRepository {
  // Все твиты
  async findAll(): Promise<Twit[]> {
    return await Twit.findAll({
      order: [["created_at", "DESC"]],
    });
  }

  //   получить твит по id
  async findById(id: string): Promise<Twit | null> {
    return await Twit.findByPk(id);
  }

  // создать твит
  async create(twitData: { content: string; author: string }): Promise<Twit> {
    return await Twit.create(twitData);
  }

  //   обновить твит
  async update(id: number, content: string): Promise<Twit | null> {
    const twit = await Twit.findByPk(id);
    if (!twit) return null;
    await twit.update({ content });
    return twit;
  }
  // удалить твит
  async delete(id: string): Promise<boolean> {
    const result = await Twit.destroy({
      where: { id },
    });
    return result > 0;
  }
}
