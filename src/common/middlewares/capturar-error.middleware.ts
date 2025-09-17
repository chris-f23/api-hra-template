import { ErrorRequestHandler } from "express";
import { APIError } from "../api-error";

export function capturarError() {
  const middleware: ErrorRequestHandler = (error, req, res, next) => {
    if (error instanceof APIError) {
      return res.status(error.codigo_estado).send({
        error: {
          mensaje: error.mensaje,
          errores: error.detalles,
          detalles: error.detalles,
        },
      });
    }
    return res.status(500).send({
      error: {
        mensaje: error.message,
      },
    });
  };
  return middleware;
}
