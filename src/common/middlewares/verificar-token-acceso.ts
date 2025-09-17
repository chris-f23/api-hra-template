import { RequestHandler } from "express";
import { APIError } from "../api-error";
import jwt from "jsonwebtoken";

export function verificarTokenAcceso(options: Options) {
  const middleware: RequestHandler = (req, res, next) => {
    try {
      const authorizationHeader = req.headers.authorization?.trim();
      if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
        throw APIError.unauthorized();
      }

      const bearerToken = authorizationHeader.split(" ")[1];
      req.payload = jwt.decode(bearerToken) as any;

      try {
        jwt.verify(bearerToken, options.jwtSecret);
      } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
          throw APIError.unauthorized(
            `El token de acceso es invalido (${error.message}).`
          );
        }
        throw APIError.internalError(
          "Ocurrio un error al intentar verificar el token de acceso."
        );
      }

      next();
      return;
    } catch (error) {
      if (error instanceof APIError) {
        next(error);
        return;
      }

      next(
        APIError.internalError(
          "Ocurrió un error interno al intentar verificar el token de acceso."
        )
      );
    }
  };

  return middleware;
}

type Options = {
  jwtSecret: string;
};
