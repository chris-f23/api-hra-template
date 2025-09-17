import { IRouter, Request, Response } from "express";

declare global {
  namespace Express {
    export interface Request {
      payload: {
        usuario: string;
      };
    }
  }
  type IRegistrable = {
    register(server: IRouter): void;
  };
  type EndpointMethod = "get" | "post" | "put" | "delete" | "patch";
}
