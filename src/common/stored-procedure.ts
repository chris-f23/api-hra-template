import { TYPES, Request, Connection } from "tedious";

export class StoredProcedure<TParams extends Record<string, PrimitiveType>> {
  readonly fullName: string;

  constructor(options: Options) {
    this.fullName = options.fullName;
  }

  async execute(connection: Connection, parameters: TParams) {
    const promise = new Promise<any>((resolve, reject) => {
      const dbRequest = new Request(this.fullName, (error, rowCount, rows) => {
        if (error) {
          reject(error);
        }
      });

      const rows: any[] = [];
      dbRequest.on("error", (error) => reject(error));

      dbRequest.on("row", (columns) => {
        rows.push(
          Object.fromEntries(
            Object.keys(columns).map((columnName) => [
              columnName,
              // @ts-ignore
              columns[columnName].value,
            ])
          )
        );
      });

      dbRequest.on("requestCompleted", () => resolve(rows));

      for (const [parameterName, parameterValue] of Object.entries(
        parameters
      )) {
        const primitiveParameterType = typeof parameterValue;

        let sqlParameterType;

        if (primitiveParameterType === "string") {
          sqlParameterType = TYPES.VarChar;
        } else if (primitiveParameterType === "number") {
          sqlParameterType = TYPES.Int;
        } else if (primitiveParameterType === "boolean") {
          sqlParameterType = TYPES.Bit;
        } else if (primitiveParameterType === "undefined") {
          sqlParameterType = TYPES.VarChar;
        } else {
          // Default.
          sqlParameterType = TYPES.VarChar;
        }

        dbRequest.addParameter(parameterName, sqlParameterType, parameterValue);
      }

      connection.callProcedure(dbRequest);
    });

    return promise;
  }
}

type PrimitiveType = string | number | boolean | null | undefined;

type Options = {
  fullName: string;
};
