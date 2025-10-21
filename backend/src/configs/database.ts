import dotenv from "dotenv";
import { Sequelize } from "sequelize";
dotenv.config();

const db = new Sequelize({
  database: process.env.DB_NAME!,
  dialect: "postgres",
  username: process.env.DB_USER!,
  password: process.env.DB_PASS!,
  host: process.env.DB_HOST!,
  port: Number(process.env.DB_PORT!),
  timezone: "+08:00",
});

export default db;
