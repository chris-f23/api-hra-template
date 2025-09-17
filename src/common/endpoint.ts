import { Application, IRouter, RequestHandler } from "express";
import { verificarTokenAcceso } from "./middlewares/verificar-token-acceso";

export class Endpoint<TInput, TOutput> implements IRegistrable {
  path: string;
  method: EndpointMethod;
  validateParameters: ValidateParameters<TInput>;
  handler: Handler<TInput, TOutput>;

  constructor(options: Options<TInput, TOutput>) {
    this.path = options.path;
    this.method = options.method;
    this.validateParameters = options.validateParameters;
    this.handler = options.handler;
  }

  register(server: IRouter) {
    server[this.method](this.path, async (req, res, next) => {
      const input = await this.validateParameters({
        query: req.query,
        body: req.body,
        params: req.params,
        payload: req.payload,
      });

      const response = await this.handler(input);

      res.send(response);
    });
  }
}

type RequestParameters = {
  body: unknown;
  params: Record<string, string>;
  query: unknown;
  payload: { usuario: string } | undefined;
};

type ValidateParameters<TValidParameters> = (
  parameters: RequestParameters
) => TValidParameters | Promise<TValidParameters>;

type HandlerResponse<TResult> = {
  data: TResult;
};

type Handler<TInput, TOutput> = (
  input: TInput
) => HandlerResponse<TOutput> | Promise<HandlerResponse<TOutput>>;

type Options<TValidParameters, TOutput> = {
  path: string;
  method: "get" | "post" | "put" | "delete" | "patch";
  validateParameters: ValidateParameters<TValidParameters>;
  handler: Handler<TValidParameters, TOutput>;
};
