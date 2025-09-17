import { profesionalesController } from "./profesionales";
import { Controller } from "../common/controller";

// Endpoints que no requieren autenticación.
export const publicController = new Controller([]);

// Endpoints que requieren autenticación.
export const privateController = new Controller([profesionalesController]);
