import { IParamGetListDate } from "../param.interface";
import { MaterialGroupCode, StatusWarehouse } from "~/utils";
import { IParamGetList } from "../param.interface";
import { IShape } from "../config";
import { StatusInventory } from "~/utils/constant/inventory.types";
import { TypeWh, TypeWhBill } from "~/utils/constant";

export interface IGetListSalesInvoice {
  id: number;
  object_id: number;
  object_info: string;
  object_code: string;
  object_name: string;
  invoice_date: string;
  invoice_number: string;
  document_date: string;
  document_number: string;
  currency_id: number;
  currency_code: string;
  currency_name: string;
  currency_symbol: string;
  total: number;
  status: string;
  status_content: string;
  note: string;
  create_userid: number;
  create_time: string;
  update_userid: number;
  update_time: string;
  vat_id: number;
  vat_code: string;
  vat_name: string;
  vat_percent: number;
  total_vat: number;
  total_in: number;
}

export interface IGetListSalesInvoiceDetail {
  id: number;
  sales_invoice_id: number;
  order_delivery_id: number;
  order_detail_id: number;
  object_id: number;
  product_id: number;
  order_detail_code: string;
  order_detail_delivery_date: string;
  prod_code: string;
  prod_name: string;
  draw_code: string;
  order_detail_price: string;
  amount: number;
  delivery_date: string;
  total_order_detail: number;
  delivery_address: string;
  date_invoice: string;
  receive_money_date: string;
  invoice_date: string;
  invoice_number: string;
  document_date: string;
  document_number: string;
  status: string;
  status_content: string;
  currency_code: string;
  currency_name: string;
  currency_symbol: string;
  vat_id: number;
  vat_code: string;
  vat_name: string;
  vat_percent: number;
  total_vat: number;
  total_in: number;

  status_delivery?: string;
  status_delivery_content?: string;
}
