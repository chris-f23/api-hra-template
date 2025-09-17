import { Controller } from "../../common/controller";
import { listProfesionalesV2 } from "./list-profesionales-v2";

export const profesionalesController = new Controller([listProfesionalesV2]);
