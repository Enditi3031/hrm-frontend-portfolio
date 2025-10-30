import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { IInsurance, IProcessInsurance } from "./config.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class Config_InsuranceService {
  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IInsurance>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "insurance", functNm: "get_by_id" },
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
    alertActionService?: AlertActionService
  ): Observable<IResponse<IInsurance[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "insurance",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
      ],
      alertActionService: alertActionService,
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
    data: IProcessInsurance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "insurance", functNm: "insert" },
      params: [
        data.code_insurance,
        data.name_insurance,
        data.percent_employee,
        data.percent_company,
        data.effective_date,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessInsurance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "insurance", functNm: "update" },
      params: [
        data.id,
        data.code_insurance,
        data.name_insurance,
        data.percent_employee,
        data.percent_company,
        data.effective_date,
        data.note,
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
      service: { biz: "config", object: "insurance", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IInsurance[];
    lastId: number;
  } {
    const data_map: IInsurance[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        code_insurance: item.o_3,
        name_insurance: item.o_4,
        percent_employee: item.o_5,
        percent_company: item.o_6,
        effective_date: item.o_7,
        note: item.o_8,
        create_time: item.o_9,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IInsurance {
    return {
      id: item.o_1,
      code_insurance: item.o_2,
      name_insurance: item.o_3,
      percent_employee: item.o_4,
      percent_company: item.o_5,
      effective_date: item.o_6,
      note: item.o_7,
      create_time: item.o_8,
    };
  }
}
