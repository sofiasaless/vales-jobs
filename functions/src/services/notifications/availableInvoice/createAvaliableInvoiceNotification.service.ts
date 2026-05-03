import { EnterpriseToCreateInvoiceModel } from "../../../firestore/enterprise/enterprise.model";
import { INotification } from "../types";

export class CreateAvaliableInvoiceNotificationService {
  async execute(enterprises: EnterpriseToCreateInvoiceModel[]) {
    const notifications: INotification[] = enterprises.map((ent) => {
      return {
        title: "🧾 Fatura disponível",
        description:
          "Sua fatura já está disponível na seção de Mensalidades! Fique atento com a data de vencimento.",
        pushTokens: ent.pushTokens,
      };
    });

    return notifications;
  }
}
