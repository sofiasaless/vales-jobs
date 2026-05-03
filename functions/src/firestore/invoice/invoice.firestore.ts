import { BaseFirestore } from "../base.firestore";
import { Collections } from "../collections.enum";
import { EnterpriseToCreateInvoiceModel } from "../enterprise/enterprise.model";
import { CreateInvoice, InvoiceStatus } from "./invoice.model";
import { setDate } from "date-fns";

class InvoiceFirestore extends BaseFirestore {
  constructor() {
    super(Collections.INVOICES);
  }

  async createInvoice(enterpriseData: EnterpriseToCreateInvoiceModel) {
    const dueDate = setDate(new Date(), enterpriseData.dia_pagamento);
    const invoiceToSave: CreateInvoice = {
      link: enterpriseData.link_padrao,
      valor: enterpriseData.valor_plano,
      data_pagamento: null,
      data_criacao: new Date(),
      data_vencimento: dueDate,
      status: InvoiceStatus.PENDING,
      restaurante_ref: this.idToDocumentReference(enterpriseData.id, Collections.ENTERPRISES),
    };

    await this.setup().add(invoiceToSave);
  }
}

export const invoiceFirestore = new InvoiceFirestore();
