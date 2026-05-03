export class EnterpriseModel {
  id: string;
  pushTokens: string[];
}

export class EnterpriseToCreateInvoiceModel extends EnterpriseModel {
  link_padrao: string;
  valor_plano: number;
  dia_pagamento: number;
}
