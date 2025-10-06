import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { logger } from "@/utils/log";

dotenv.config();

const dataBasePassword = process.env.DATABASE_PASSWORD;
const dataBasehost = process.env.DATABASE_HOST;
const dataBaseName = process.env.DATABASE_NAME;
const dataBasePort = Number(process.env.DATABASE_PORT);

export const sequelize = new Sequelize(
  dataBaseName!,
  "postgres",
  dataBasePassword,
  {
    host: dataBasehost,
    port: dataBasePort!,
    dialect: "postgres",
    logging: console.log,
  }
);

export const connectSequelize = async () => {
  try {
    await sequelize.authenticate();
    logger.info("sequelize is connect");
  } catch (error) {
    logger.error(error);
  }
};
