import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { IProcessSalary, ISalary } from "./config.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class Config_ScaleSalaryService {
  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<ISalary>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "scale_salary", functNm: "get_by_id" },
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
  ): Observable<IResponse<ISalary[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "scale_salary",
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
    data: IProcessSalary,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "scale_salary", functNm: "insert" },
      params: [data.name, data.note, data.min_salary,data.max_salary,data.code],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessSalary,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "scale_salary", functNm: "update" },
      params: [data.id, data.name, data.note, data.min_salary,data.max_salary,data.code],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "scale_salary", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: ISalary[];
    lastId: number;
  } {
    const data_map: ISalary[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        name: item.o_3,
        note: item.o_4,
        min_salary: item.o_5,
        max_salary: item.o_6,
        code: item.o_7,
        last_staff_name: item.o_8,
        last_date: item.o_9,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }
  private static Map_get_by_id(item: IDataResponse): ISalary {
    return {
      id: item.o_1,
      name: item.o_2,
      note: item.o_3,
      min_salary: item.o_4,
      max_salary: item.o_5,
      code: item.o_6,
      last_staff_name: item.o_7,
      last_date: item.o_8,
    };
  }
}
