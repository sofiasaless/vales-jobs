export enum EmployeeTypes {
  PERMANENT = "FIXO",
  DAILY = "DIARISTA"
}

export interface EmployeeModel {
  id: string;
  nome: string;
  primeiro_dia_pagamento: number;
  segundo_dia_pagamento: number;
  restaurante_ref: string;
}
