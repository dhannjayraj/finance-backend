import "reflect-metadata";
import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
  name: "User",
  target: class User {
    constructor() {
      this.id = undefined;
      this.name = undefined;
      this.email = undefined;
      this.password = undefined;
      this.role = undefined;
      this.isActive = true;
    }
  },
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    email: {
      type: "varchar",
    },
    password: {
      type: "varchar",
    },
    role: {
      type: "varchar",
    },
    isActive: {
      type: "boolean",
      default: true,
    },
  },
});
