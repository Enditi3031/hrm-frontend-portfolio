// region IParamGetListInventory
export interface IParamGetListGroup {
  last_id: number;
  key_search: string;
}

export interface IParamGetListSalesInvoiceDetail {
  last_id: number;
  sales_invoice_id: number;
  key_search: string;
}
export interface IParamActionPermission {
  biz: string;
  object: string;
  function: string;
  action_type: string;
  check_permission: string;
}
export interface IParamChangePermission extends IParamActionPermission {
  id: number;
}
// region IParamInsertInventory
export interface IParamInsertGroup {
  code: string;
  name: string;
}

export interface IParamUpdateGroup extends IParamInsertGroup {
  id: number;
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
