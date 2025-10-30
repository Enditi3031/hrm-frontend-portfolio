import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IGetListSalesInvoice } from "./screen.key.interface";
// import { StatusInventory } from "~/utils/constant/inventory.types";
import {
  IParamGetListSalesInvoice,
  IParamInsertSalesInvoice,
  IParamUpdateSalesInvoice,
} from "./screen.params.interface";
import {
  IDataResponse,
  IOResult,
  IRequestInfo,
} from "~/services/api/param.interface";
import { SendSocketService } from "~/services/api/send_socket.service";

@Injectable({ providedIn: "root" })
export class Acc_SalesInvoiceService {
  constructor() {}

  // region get_list
  static get_list$(
    data: IParamGetListSalesInvoice,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListSalesInvoice[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "acc", object: "sales_invoice", functNm: "get_list" },
      params: [
        data.last_id,
        data.object_id,
        data.date_start,
        data.date_end,
        data.key_search,
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list(value.result.proc_data.rows);

        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  // region delete
  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "acc", object: "sales_invoice", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  // region insert
  static insert$(
    data: IParamInsertSalesInvoice,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "acc", object: "sales_invoice", functNm: "insert" },
      params: [
        data.object_id,
        data.invoice_date,
        data.invoice_number,
        data.document_date,
        data.document_number,
        data.total,
        data.currency_id,
        data.vat_id,
        data.list_delivery,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: value.result.proc_data.rows[0]["o_1"] },
        };
      })
    );
  }
  // region insert
  static update$(
    data: IParamUpdateSalesInvoice,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "acc", object: "sales_invoice", functNm: "update" },
      params: [
        data.id,
        data.invoice_date,
        data.invoice_number,
        data.document_date,
        data.document_number,
        data.vat_id,
        data.total,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: value.result.proc_data.rows[0]["o_1"] },
        };
      })
    );
  }

  // region change_status
  static change_status$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "acc",
        object: "sales_invoice",
        functNm: "change_approved",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  // region get_by_id
  static get_by_id$(
    data: {
      id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListSalesInvoice;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "acc", object: "sales_invoice", functNm: "get_by_id" },
      params: [data.id],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: this.Map_get_by_id(value.result.proc_data.rows[0]),
        };
      })
    );
  }

  // region Map_get_by_id
  private static Map_get_by_id(item: IDataResponse): IGetListSalesInvoice {
    return {
      id: item.o_1,
      object_id: item.o_2,
      object_info: item.o_3,
      object_code: item.o_4,
      object_name: item.o_5,
      invoice_date: item.o_6,
      invoice_number: item.o_7,
      document_date: item.o_8,
      document_number: item.o_9,
      currency_id: item.o_10,
      currency_code: item.o_11,
      currency_name: item.o_12,
      currency_symbol: item.o_13,
      total: item.o_14,
      status: item.o_15,
      status_content: item.o_16,
      note: item.o_17,
      create_userid: item.o_18,
      create_time: item.o_19,
      update_userid: item.o_20,
      update_time: item.o_21,
      vat_id: item.o_22,
      vat_code: item.o_23,
      vat_name: item.o_24,
      vat_percent: item.o_25,
      total_vat: item.o_26,
      total_in: item.o_27,
    };
  }

  // region Map_get_list
  private static Map_get_list(data: IDataResponse[]): {
    data: IGetListSalesInvoice[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListSalesInvoice = {
        id: item.o_1,
        object_id: item.o_2,
        object_info: item.o_3,
        object_code: item.o_4,
        object_name: item.o_5,
        invoice_date: item.o_6,
        invoice_number: item.o_7,
        document_date: item.o_8,
        document_number: item.o_9,
        currency_id: item.o_10,
        currency_code: item.o_11,
        currency_name: item.o_12,
        currency_symbol: item.o_13,
        total: item.o_14,
        status: item.o_15,
        status_content: item.o_16,
        note: item.o_17,
        create_userid: item.o_18,
        create_time: item.o_19,
        update_userid: item.o_20,
        update_time: item.o_21,
        vat_id: item.o_22,
        vat_code: item.o_23,
        vat_name: item.o_24,
        vat_percent: item.o_25,
        total_vat: item.o_26,
        total_in: item.o_27,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
}
