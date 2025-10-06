import { Request, Response } from "express";
import { TwitRepository } from "../../repositories/TwitRepository";
import { logger } from "@/utils/log";
import {
  Controller,
  Route,
  Tags,
  Get,
  Path,
  Post,
  SuccessResponse,
} from "tsoa";
import { Twit } from "@/models/Twit";

// контроллер это ручка связь фронт-бэк.
// сервис- это логика бэкенда, общение с бд
// репозиторий- общение с бд

@Route("Twits")
@Tags("Twits")
export class TwitController extends Controller {
  private twitRepository = new TwitRepository();

  @Get("/")
  public async getAllTwits(): Promise<Twit[]> {
    try {
      const twits = await this.twitRepository.findAll();
      return twits;
    } catch (err) {
      logger.error(err);
      this.setStatus(500);
      throw new Error("Ошибка в получении твитов");
    }
  }

  @Get("/{id}")
  public async getOneTwit(@Path() id: string) {
    try {
      const twit = await this.twitRepository.findById(id);
      if (!twit) {
        this.setStatus(404);
        throw new Error("Твит не найден");
      }
      return twit;
    } catch (err) {
      logger.error(err);
      this.setStatus(500);
      throw new Error("Ошибка в поиске твита");
    }
  }
  @Post("/")
  @SuccessResponse("201", "Created")
  public async createTwits(
    @Body() body: { content: string; author: string }
  ): Promise<Twit> {
    try {
      const { content, author } = body;

      if (!content || !author) {
        this.setStatus(400);
        throw new Error("Поля обязательны к заполнению");
      }

      const newTwit = await this.twitRepository.create({ content, author });
      this.setStatus(201);
      return newTwit;
    } catch (err) {
      logger.error(err);
      this.setStatus(500);
      throw new Error("Ошибка в создание твита");
    }
  }

  @Delete("/{id}")
  @SuccessResponse("204", "Deleted")
  public async deleteTwit(@Path() id: string): Promise<void> {
    try {
      const deleted = await this.twitRepository.delete(id);
      if (!deleted) {
        this.setStatus(404);
        throw new Error("Твит не найден");
      }
      this.setStatus(204);
    } catch (err) {
      logger.error(err);
      this.setStatus(500);
      throw new Error("Ошибка в удалении");
    }
  }
}
