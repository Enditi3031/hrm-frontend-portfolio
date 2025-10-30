import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";

import { map } from "rxjs/operators";
import { IDataResponse, IParamGetList, IResponse } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";
import { IProcessTaxDeduction, ITaxDeduction } from "../config.interface";

@Injectable({
  providedIn: "root",
})
export class Config_TaxDeductedService {
  constructor() {}

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<ITaxDeduction>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "tax_deduction", functNm: "get_by_id" },
      params: Object.values(data),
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

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<ITaxDeduction[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "tax_deduction",
        functNm: "get_list",
      },
      params: [data.lastId, `%${(data.keySearch || "").trim()}%`, data.status],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const data_map = this.Map_get_list(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: data_map.data,
          lastId: data_map.lastId,
        };
      })
    );
  }

  static insert$(
    data: IProcessTaxDeduction,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "tax_deduction", functNm: "insert" },
      params: [
        data.regulation_ref,
        data.deducted_type,
        data.amount,
        data.effective_date,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessTaxDeduction,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "tax_deduction", functNm: "update" },
      params: [
        data.id,
        data.regulation_ref,
        data.deducted_type,
        data.amount,
        data.effective_date,
        data.expired_date,
        data.note
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "tax_deduction", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: ITaxDeduction[];
    lastId: number;
  } {
    const data_map: ITaxDeduction[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        regulation_ref: item.o_3,
        deducted_type: item.o_4,
        deducted_name: item.o_5,
        amount: item.o_6,
        effective_date: item.o_7,
        expired_date: item.o_8,
        note: item.o_9,
        user_create: item.o_10,
        date_create: item.o_11,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }

  private static Map_get_by_id(item: IDataResponse): ITaxDeduction {
    return {
      id: item.o_1,
      regulation_ref: item.o_2,
      deducted_type: item.o_3,
      deducted_name: item.o_4,
      amount: item.o_5,
      effective_date: item.o_6,
      expired_date: item.o_7,
      note: item.o_8,
      user_create: item.o_9,
      date_create: item.o_10,
    };
  }
}
