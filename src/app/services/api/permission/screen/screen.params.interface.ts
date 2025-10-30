// region IParamGetListInventory
export interface IParamGetListScreen {
  last_id: number;
  key_search: string;
  module: string;
}

export interface IParamGetListSalesInvoiceDetail {
  last_id: number;
  sales_invoice_id: number;
  key_search: string;
}
export interface IParamActionPermission {
  view: string;
  insert: string;
  update: string;
  delete: string;
  import: string;
  export: string;
}
export interface IParamChangePermission extends IParamActionPermission {
  id: number;
}
// region IParamInsertInventory
export interface IParamInsertScreen extends IParamActionPermission {
  key_screen: string;
  name_screen: string;
  key_module: string;
  name_module: string;
  router_module: string;
  router_screen: string;
  is_only_admin: string;
  notify_yn:string;
}

export interface IParamUpdateScreen extends IParamInsertScreen {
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
