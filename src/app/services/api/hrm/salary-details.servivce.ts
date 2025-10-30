import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IHrmSalaryDetail, IProcessSalaryDetail } from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class SalaryDetailService {
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmSalaryDetail[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "salary_details",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
      ],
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

  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmSalaryDetail[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmSalaryDetail = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_salary_history_id: item.o_3,
        type_detail_code: item.o_4,
        type_detail_content: item.o_5,
        category: item.o_6,
        amount: item.o_7,
        note: item.o_8,
        create_user: item.o_9,
        create_date: item.o_10,
        update_user: item.o_11,
        update_date: item.o_12
      };
      return d;
      10;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmSalaryDetail>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary_details", functNm: "get_by_id" },
      params: Object.values(data),
      alertActionService: alert,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: value?.result?.proc_data.rows[0],
        };
      })
    );
  }

  static insert$(
    data: Partial<IProcessSalaryDetail>,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary_details", functNm: "insert" },
      params: [
        data.hrm_salary_history_id,
        data.type,
        data.category,
        data.amount,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: value?.result?.proc_data.rows[0],
        };
      })
    );
  }

  static update$(
    data: IProcessSalaryDetail,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary_details", functNm: "update" },
      params: [
        data.id,
        data.hrm_salary_history_id,
        data.type,
        data.category,
        data.amount,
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
      service: { biz: "hrm", object: "salary_details", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
}
