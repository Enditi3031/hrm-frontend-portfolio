import { Injectable } from "@angular/core";
import { IProcessWorkHistory, IWorkHistory } from "./hrm.interface";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IRequestInfo,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class Work_HistoryService {
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IWorkHistory[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "workhistory", functNm: "get_list" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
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

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "workhistory", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: IProcessWorkHistory,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<null>
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "workhistory", functNm: "insert" },
      params: [
        data.staff_id,
        data.start_date,
        data.end_date,
        data.note
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((data) => {
        return {
          ...data,
        };
      })
    );
  }

  static update$(
    data:IProcessWorkHistory,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "workhistory", functNm: "update" },
      params: [
        data.id,
        data.staff_id,
        data.start_date,
        data.end_date,
        data.note
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  private static Map_get_list(data: IDataResponse[]): {
    data: IWorkHistory[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IWorkHistory = {
        lastId: item.o_1,
        id: item.o_2,
        staff_id: item.o_3,
        staff_name: item.o_4,
        staff_email: item.o_5,
        staff_phone: item.o_6,
        department_code: item.o_7,
        department_name: item.o_8,
        position_code: item.o_9,
        position_name: item.o_10,
        start_date: item.o_11,
        end_date: item.o_12,
        note: item.o_13,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
//   private static Map_get_by_id(item: IDataResponse): IWorkHistory {
//     return {
//       id: item.o_1,
//       staff_id: item.o_2,
//       staff_name: item.o_3,
//       staff_email: item.o_4,
//       staff_phone: item.o_5,
//       department_code: item.o_6,
//       department_name: item.o_7,
//       position_code: item.o_8,
//       position_name: item.o_9,
//       start_date: item.o_10,
//       end_date: item.o_11,
//       note: item.o_12,
//     };
//   }
}
