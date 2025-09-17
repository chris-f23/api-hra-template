import { ErrorRequestHandler } from "express";
import z, { ZodError } from "zod";
import { APIError } from "../api-error";

export function transformarErrorZod() {
  const middleware: ErrorRequestHandler = (error, req, res, next) => {
    if (error instanceof ZodError) {
      next(
        APIError.badRequest(
          error.issues.map(
            (e) =>
              (e.path.length > 0 ? `'${e.path.join(".")}': ` : "") +
              `${e.message}`
          )
        )
      );
      return;
    }
    next(error);
    return;
  };

  return middleware;
}
