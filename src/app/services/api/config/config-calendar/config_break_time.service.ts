import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IProcessWorkTime, IWorkTime } from "../config.interface";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
// thiet lap gio nghi cua ca lam viec
export class Config_Break_Time_Service {
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IWorkTime[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_time",
        functNm: "get_list",
      },
      params: [data.lastId, `%${(data.keySearch || "").trim()}%`],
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
  static get_by_id$(
          data: { id: number },
          alert: AlertActionService
        ): Observable<IResponse<IWorkTime>> {
          return SendSocketService.send$({
            service: { biz: 'config', object: 'calendar_work_time', functNm: 'get_by_id' },
            params: Object.values(data),
            alertActionService: alert,
          }).pipe(
            map((value) => {
              return {
                ...value,
                data:value.result.proc_data.rows,
              };
            })
          );
        }
  static insert$(
    data: IProcessWorkTime,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_time",
        functNm: "insert",
      },
      params: [
        data.title,
        data.start_time,
        data.end_time,
        data.note,
        data.work_time_type_id,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessWorkTime,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_time",
        functNm: "update",
      },
      params: [
        data.id,
        data.title,
        data.start_time,
        data.end_time,
        data.note,
        data.work_time_type_id,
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
        object: "calendar_work_time",
        functNm: "delete",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IWorkTime[];
    lastId: number;
  } {
    const data_map: IWorkTime[] = data.map((item) => {
      return {
        lastId: item.o_1,
        id: item.o_2,
        title: item.o_3,
        start_time: item.o_4,
        end_time: item.o_5,
        note: item.o_6,
        create_user_id: item.o_7,
        create_user_name: item.o_8,
        create_date: item.o_9,
        work_time_type_id: item.o_10,
        update_date: item.o_11,
        update_user_id: item.o_12,
        update_user_name: item.o_13,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IWorkTime {
    return {
      lastId: item.o_1,
      id: item.o_2,
      title: item.o_3,
      start_time: item.o_4,
      end_time: item.o_5,
      note: item.o_6,
      create_user_id: item.o_7,
      create_user_name: item.o_8,
      create_date: item.o_9,
      work_time_type_id: item.o_10,
      update_date: item.o_11,
      update_user_id: item.o_12,
      update_user_name: item.o_13,
    };
  }
}
