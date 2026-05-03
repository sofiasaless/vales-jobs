/* eslint-disable max-len */
/* eslint-disable require-jsdoc */
import { Collections } from "../collections.enum";
import { EnterpriseModel } from "./enterprise.model";
import { EmployeeModel } from "../employee/employee.model";
import { db } from "../config";

class EnterpriseFirestore {
  private async getById(id: string) {
    console.debug("searching for enterprise ", id);
    const docSnapshot = await db
      .collection(Collections.ENTERPRISES)
      .doc(id)
      .get();

    return {
      id: docSnapshot.id,
      pushTokens: docSnapshot.data()?.pushTokens,
    } as EnterpriseModel;
  }

  async mapEnterprisesWithDueEmployees(employees: EmployeeModel[]) {
    console.debug("doing firt map... ");
    const baseMap = new Map<string, EmployeeModel[]>();
    employees.forEach((emp) => {
      if (baseMap.has(emp.restaurante_ref)) {
        const actualEmployees = baseMap.get(emp.restaurante_ref);
        if (actualEmployees) {
          actualEmployees?.push(emp);
          baseMap.set(emp.restaurante_ref, actualEmployees);
        }
      } else {
        baseMap.set(emp.restaurante_ref, [emp]);
      }
    });

    console.debug("first mapped enterprises and employees ", baseMap);
    const finalMap = new Map<EnterpriseModel, EmployeeModel[]>();
    const keys = Array.from(baseMap.keys());
    await Promise.all(
      keys.map(async (k) => {
        const enterpriseFound = await this.getById(k);
        console.debug("enterprise found ", enterpriseFound);
        finalMap.set(enterpriseFound, baseMap.get(k)!);
      }),
    );

    console.debug("final mapped enterprises and employees ", finalMap);
    return finalMap;
  }
}

export const enterpriseFirestore = new EnterpriseFirestore();
