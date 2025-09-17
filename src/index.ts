import "dotenv/config";
import { validateConfig } from "./common/config";
import { createServer } from "./server";
import { connectDatabase, getConnection } from "./common/db";
import { privateController, publicController } from "./api";
import jwt from "jsonwebtoken";

const config = validateConfig(process.env);

const server = createServer({
  jwtSecret: config.JWT_ACCESS_TOKEN_SECRET,
  privateController: privateController,
  publicController: publicController,
  baseUrl: config.BASE_URL,
});

connectDatabase({
  host: config.DB_HOST,
  port: config.DB_PORT,
  user: config.DB_USER,
  password: config.DB_PASSWORD,
  applicationName: config.APPLICATION_NAME,
});

getConnection().connect((err) => {
  if (err) {
    throw err;
  }

  server.listen(config.PORT, (error) => {
    if (error) {
      throw error;
    }
    console.log(
      `🚀 ${config.APPLICATION_NAME} iniciada, escuchando en puerto ${config.PORT}`
    );

    if (config.GENERATE_EXAMPLE_ACCESS_TOKEN === true) {
      console.info("------------------------------------");
      console.info(`🔑 Token de acceso para desarrollo:`);
      console.info(
        jwt.sign(
          {
            usuario: process.env.DB_USER,
            rut: "",
          },
          config.JWT_ACCESS_TOKEN_SECRET,
          { expiresIn: "1h" }
        )
      );
    }
  });
});
