import z from "zod";
import { Endpoint } from "../../common/endpoint";
import { getConnection } from "../../common/db";
import { StoredProcedure } from "../../common/stored-procedure";

export const listProfesionalesV2 = new Endpoint({
  path: "/profesionales/v2",
  method: "get",
  validateParameters(parameters) {
    return schema.parseAsync(parameters);
  },
  async handler(input) {
    const connection = getConnection();

    const result = await listProfesionalesStoredProcedure.execute(connection, {
      estado: input.query.estado,
    });

    return {
      data: result,
    };
  },
});

const listProfesionalesStoredProcedure = new StoredProcedure<{
  estado?: "activo" | "inactivo";
}>({
  fullName: "API_CORPORATIVA_ListProfesionalesV2",
});

const schema = z.object({
  query: z.object({
    procedencia: z
      .enum(["interno", "externo"], {
        error: "Debe ser 'interno' o 'externo'",
      })
      .optional(),
    estado: z
      .enum(["activo", "inactivo"], {
        error: "Debe ser 'activo' o 'inactivo'",
      })
      .optional(),
  }),
});
