import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";

import { map } from "rxjs/operators";
import { IDataResponse, IParamGetList, IResponse } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";
import {
  IProcessTaxDeduction,
  IProcessTaxPersional,
  ITaxDeduction,
  ITaxPersional,
} from "../config.interface";

@Injectable({
  providedIn: "root",
})
export class Config_TaxPersionalService {
  constructor() {}

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<ITaxPersional>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "tax_personal_income",
        functNm: "get_by_id",
      },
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
  ): Observable<IResponse<ITaxPersional[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "tax_personal_income",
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
    data: IProcessTaxPersional,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "tax_personal_income",
        functNm: "insert",
      },
      params: [
        data.regulation_ref,
        data.tier_no,
        data.min_income,
        data.max_income,
        data.tax_rate,
        data.quick_deduction,
        data.effective_date
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessTaxPersional,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "tax_personal_income",
        functNm: "update",
      },
      params: [
        data.id,
        data.regulation_ref,
        data.tier_no,
        data.min_income,
        data.max_income,
        data.tax_rate,
        data.quick_deduction,
        data.effective_date,
        data.expired_date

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
      service: {
        biz: "config",
        object: "tax_personal_income",
        functNm: "delete",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: ITaxPersional[];
    lastId: number;
  } {
    const data_map: ITaxPersional[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        regulation_ref: item.o_3,
        tier_no: item.o_4,
        min_income: item.o_5,
        max_income: item.o_6,
        tax_rate: item.o_7,
        quick_deduction: item.o_8,
        effective_date: item.o_9,
        expired_date: item.o_10,
        user_create: item.o_12,
        date_create: item.o_11,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }

  private static Map_get_by_id(item: IDataResponse): ITaxPersional {
    return {
      id: item.o_1,
      regulation_ref: item.o_2,
      tier_no: item.o_3,
      min_income: item.o_4,
      max_income: item.o_5,
      tax_rate: item.o_6,
      quick_deduction: item.o_7,
      effective_date: item.o_8,
      expired_date: item.o_9,
      user_create: item.o_10,
      date_create: item.o_11,
    };
  }
}
