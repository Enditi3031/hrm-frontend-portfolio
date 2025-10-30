// region IParamGetListInventory
export interface IParamGetListApi {
  last_id: number;
  key_search: string;
  biz: string;
  object: string;
  action_type: string;
}
export interface IParamGetListNotOnScreenApi extends IParamGetListApi {
  screen_id: number;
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
export interface IParamInsertScreen extends IParamActionPermission {
  key_screen: string;
  name_screen: string;
  key_module: string;
  name_module: string;
  router_module: string;
  router_screen: string;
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
