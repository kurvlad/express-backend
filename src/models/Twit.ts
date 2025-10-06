import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "@/datebase/sequelize";

// Создание модели для бд

export interface TwitAtributes {
  id?: string;
  content: string;
  author: string;
  likes?: number;
  created_at?: Date;
}

interface TwitCreationAttributes
  extends Optional<TwitAtributes, "id" | "likes" | "created_at"> {}

export class Twit
  extends Model<TwitAtributes, TwitCreationAttributes>
  implements TwitAtributes
{
  public id!: string;
  public content!: string;
  public author!: string;
  public likes!: number;
  public created_at!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Twit.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    author: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    likes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "twits", // имя таблицы в БД
    sequelize, // экземпляр sequelize
    timestamps: true, // включаем временные метки
    createdAt: "created_at", // используем created_at вместо createdAt
    updatedAt: false, // отключаем updatedAt
  }
);
