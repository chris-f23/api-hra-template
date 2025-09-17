import { IRouter } from "express";

export class Controller implements IRegistrable {
  registrables: IRegistrable[];

  constructor(registrables: IRegistrable[]) {
    this.registrables = registrables;
  }

  register(server: IRouter) {
    for (const registrable of this.registrables) {
      registrable.register(server);
    }
  }
}
