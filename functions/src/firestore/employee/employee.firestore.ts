/* eslint-disable object-curly-spacing */
/* eslint-disable require-jsdoc */
import { getTodayNumber } from "../../util/functions";
import { Collections } from "../collections.enum";
import { db } from "../config";
import { EmployeeModel, EmployeeTypes } from "./employee.model";

class EmployeeFirestore {
  async getAllDueEmployees() {
    console.debug("looking for all employees");

    const today = getTodayNumber();

    console.debug("today is ", today);
    const employeeSnapshot = await db
      .collection(Collections.EMPLOYEES)
      .where("tipo", "==", EmployeeTypes.PERMANENT)
      .get();

    console.debug("employees found, filtering");
    const filtered: EmployeeModel[] = [];
    employeeSnapshot.docs.forEach((doc) => {
      if (
        Number(doc.data().primeiro_dia_pagamento) === today ||
        Number(doc.data().segundo_dia_pagamento) === today
      ) {
        filtered.push({
          id: doc.id,
          nome: doc.data().nome,
          primeiro_dia_pagamento: Number(doc.data().primeiro_dia_pagamento),
          segundo_dia_pagamento: Number(doc.data().segundo_dia_pagamento),
          restaurante_ref: doc.data().restaurante_ref.id,
        } as EmployeeModel);
      }
    });
    console.debug("filtered employees ", filtered);

    return filtered;
  }
}

export const employeeFirestore = new EmployeeFirestore();
