import { Connection, ConnectionConfiguration } from "tedious";

let connection: Connection | undefined = undefined;
let config: ConnectionConfiguration | undefined = undefined;

export function connectDatabase(options: Options) {
  if (connection !== undefined) {
    return;
  }

  config = {
    server: options.host,
    options: {
      port: options.port,
      encrypt: false,
      trustServerCertificate: true,
      rowCollectionOnDone: true,
      appName: options.applicationName,
      useColumnNames: true,
    },
    authentication: {
      type: "default",
      options: {
        userName: options.user,
        password: options.password,
      },
    },
  };

  connection = new Connection(config);
}

export function getConnection() {
  if (connection === undefined) {
    throw new Error("La base de datos no esta conectada.");
  }
  return connection;
}

type Options = {
  user: string;
  password: string;
  host: string;
  port: number;
  applicationName: string;
};
