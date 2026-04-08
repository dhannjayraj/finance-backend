import "reflect-metadata";
import { EntitySchema } from "typeorm";

export const Record = new EntitySchema({
  name: "Record",
  target: class Record {
    constructor() {
      this.id = undefined;
      this.amount = undefined;
      this.type = undefined;
      this.category = undefined;
      this.date = undefined;
      this.note = undefined;
    }
  },
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    amount: {
      type: "numeric",
    },
    type: {
      type: "varchar",
    },
    category: {
      type: "varchar",
    },
    date: {
      type: "timestamp",
    },
    note: {
      type: "varchar",
      nullable: true,
    },
  },
});
