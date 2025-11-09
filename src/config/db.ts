// src/config/db.ts
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize({
  dialect: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: process.env.DB_PASSWORD as string,
  database: process.env.DB_NAME as string,
  logging: false,
});

sequelize
  .authenticate()
  .then(() => console.log("DB Ulandi"))
  .catch((error: any) => console.log(error.message as string));

sequelize.sync({ force: true });

export default sequelize;
