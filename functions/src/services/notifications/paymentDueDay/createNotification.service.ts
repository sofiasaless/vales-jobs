import { employeeFirestore } from "../../../firestore/employee/employee.firestore";
import { EmployeeModel } from "../../../firestore/employee/employee.model";
import { enterpriseFirestore } from "../../../firestore/enterprise/enterprise.firestore";
import { INotification } from "../types";

export class CreateEmployeePaymentNotificationService {
  async execute() {
    const employeesFound = await employeeFirestore.getAllDueEmployees();
    const mapped =
      await enterpriseFirestore.mapEnterprisesWithDueEmployees(employeesFound);

    const enterprisesKeys = Array.from(mapped.keys());
    console.debug("making notifications ");
    const notifications = enterprisesKeys.map((ek) => {
      return {
        title: "📅 Dia de Pagamento",
        description: this.formatEmployeeDescription(Array.from(mapped.get(ek)!)),
        pushTokens: ek.pushTokens,
      } as INotification;
    });

    console.debug("notifications created ", notifications);
    return notifications;
  }

  private formatEmployeeDescription(data: EmployeeModel[]) {
    let description = "Hoje é dia de pagar: ";
    const names = data.map((d) => d.nome);
    return description += names.join(", ");
  }
}
