import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import {
  IDayOffWeek,
  IProcessDayOffWeek,
  IProcessWorkTime,
  IWorkTime,
} from "../config.interface";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class DayofWeek_Service {
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IDayOffWeek[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_calendar_day_of_weeks",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        data.keySearch,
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
  static insert$(
    data: IProcessDayOffWeek,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_calendar_day_of_weeks",
        functNm: "insert",
      },
      params: [
        data.day_of_week,
        data.hours_off,
        data.effective_date,
        data.expiration_date,
        data.note,
        data.colors,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessDayOffWeek,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_calendar_day_of_weeks",
        functNm: "update",
      },
      params: [
        data.id,
        data.day_of_week,
        data.hours_off,
        data.effective_date,
        data.expiration_date,
        data.note,
        data.colors,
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
        object: "config_calendar_day_of_weeks",
        functNm: "delete",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IDayOffWeek[];
    lastId: number;
  } {
    const data_map: IDayOffWeek[] = data.map((item) => {
      return {
        lastId: item.o_1,
        id: item.o_2,
        day_of_week: item.o_3,
        hours_off: item.o_4,
        note: item.o_5,
        colors: item.o_6,
        start_date: item.o_7,
        end_date: item.o_8,
        create_user_id: item.o_9,
        create_user_name: item.o_10,
        create_date: item.o_11,
        update_date: item.o_12,
        update_user_id: item.o_13,
        update_user_name: item.o_14,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id || 0,
    };
  }
}
