import { DocumentReference } from "firebase-admin/firestore";

export enum InvoiceStatus {
  PENDING = "PENDENTE",
  PAID = "PAGO",
  ANALYSIS = "ANÁLISE",
  EXPIRED = "VENCIDO",
}

export interface CreateInvoice {
  status: InvoiceStatus;
  data_vencimento: Date;
  data_pagamento: Date | null;
  valor: number;
  link: string;
  restaurante_ref: DocumentReference;
  data_criacao: Date;
}
