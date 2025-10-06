import express, { NextFunction, Request, Response } from "express";

import dotenv from "dotenv";
import { twitRouter } from "./routes/twitRoutes";
import { connectSequelize, sequelize } from "./datebase/sequelize";
import { authMiddleware } from "./middleware/auth.middleware";
import { logger } from "./utils/log";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const main = async () => {
  // middlewares
  app.use(express.json());
  app.use(authMiddleware);

  // тестируем подключение бд
  connectSequelize();

  await sequelize.sync({ force: false });
  logger.info("DB Синхронизирована");

  // router
  app.use("/api/twits", twitRouter);

  // 404
  app.all(/(.*)/, (req, res) => {
    res.status(404).json({ message: "not found" });
  });

  // Обработка ошибок
  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    logger.error(err.stack);
    res.status(500).send({ message: "Something wrong" });
  });
  // запуск сервера
  app.listen(port, () => {
    logger.info(`Server is started on ${port} port`);
  });
};

main();
