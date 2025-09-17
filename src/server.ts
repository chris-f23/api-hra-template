import express, { Router } from "express";
import cors from "cors";
import { verificarTokenAcceso } from "./common/middlewares/verificar-token-acceso";
import { transformarErrorZod } from "./common/middlewares/transformar-error-zod";
import { capturarError } from "./common/middlewares/capturar-error.middleware";
import { Controller } from "./common/controller";

/**
 * Crea un servidor de express.
 */
export function createServer(options: Options) {
  const server = express();

  // Middlewares en común.
  server.use(cors());
  server.use(express.json());

  // Endpoints que no requieren autenticación.
  const mainRouter = Router({ mergeParams: true });
  options.publicController.register(mainRouter);

  // Endpoints que requieren autenticación.
  mainRouter.use(verificarTokenAcceso({ jwtSecret: options.jwtSecret }));
  options.privateController.register(mainRouter);
  server.use(options.baseUrl, mainRouter);

  // Middlewares de error.
  server.use(transformarErrorZod());
  server.use(capturarError());

  return server;
}

type Options = {
  jwtSecret: string;
  privateController: Controller;
  publicController: Controller;
  baseUrl: string;
};
