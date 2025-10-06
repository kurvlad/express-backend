import { Request, Response } from "express";
import { TwitRepository } from "../../repositories/TwitRepository";
import { logger } from "@/utils/log";

// контроллер это ручка связь фронт-бэк.
// сервис- это логика бэкенда, общение с бд
// репозиторий- общение с бд

const twitRepository = new TwitRepository();

const getAllTwits = async (req: Request, res: Response) => {
  try {
    const twits = await twitRepository.findAll();
    res.status(200).json(twits);
  } catch (err) {
    logger.error(err);
    res.status(500).json({ message: "Ошибка в получении твитов" });
  }
};

const getOneTwit = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const twit = await twitRepository.findById(id);
    if (!twit) {
      res.status(404).json({ message: "Твит не найден" });
    }
    res.status(200).json(twit);
  } catch (err) {
    logger.error(err);
    res.status(500).json({ message: "Ошибка в поиске твита" });
  }
};

const createTwits = async (req: Request, res: Response) => {
  try {
    const { content, author } = req.body;
    if (!content || !author) {
      res.status(400).json({ message: "Поля обязательны к заполнению" });
    }
    const newTwit = await twitRepository.create({ content, author });
    res.status(201).json(newTwit);
  } catch (err) {
    logger.error(err);
    res.status(500).json({ message: "Ошибка в создание твита" });
  }
};

const deleteTwit = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await twitRepository.delete(id);
    if (!deleted) {
      res.status(404).json({ message: "Твит не найден" });
    }
    res.status(204).json({ message: "удаление прошло успешно" });
  } catch (err) {
    logger.error(err);
    res.status(500).json({ message: "Ошибка в удалении" });
  }
};

export { getAllTwits, getOneTwit, createTwits, deleteTwit };
