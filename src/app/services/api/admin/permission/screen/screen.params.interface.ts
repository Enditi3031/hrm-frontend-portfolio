// region IParamGetListInventory
export interface IParamGetListSalesInvoice {
  last_id: number;
  key_search: string;
  object_id: number;
  date_start: string;
  date_end: string;
}

export interface IParamGetListSalesInvoiceDetail {
  last_id: number;
  sales_invoice_id: number;
  key_search: string;
}

// region IParamInsertInventory
export interface IParamInsertSalesInvoice {
  object_id: number;
  invoice_date: string;
  invoice_number: string;
  document_date: string;
  document_number: string;
  total: number;
  currency_id: number;
  vat_id: number;
  list_delivery: any;
  note: string;
}

export interface IParamInsertSalesInvoiceDetail {
  sales_invoice_id: number;
  order_delivery_id: number;
}

export interface IParamUpdateSalesInvoice {
  id: number;
  invoice_date: string;
  invoice_number: string;
  document_date: string;
  document_number: string;
  vat_id: number;
  total: number;
  note: string;
}
