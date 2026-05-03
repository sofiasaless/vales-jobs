import { enterpriseFirestore } from "../../../firestore/enterprise/enterprise.firestore";
import { invoiceFirestore } from "../../../firestore/invoice/invoice.firestore";

export class CreateInvoiceService {
  async execute() {
    const enterprises = await enterpriseFirestore.getWhoExpiresSoon();
    await Promise.all(
      enterprises.map(async (ent) => {
        await invoiceFirestore.createInvoice(ent);
      }),
    );
    return enterprises;
  }
}
