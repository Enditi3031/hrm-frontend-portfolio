import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IParamGetListCalendar, IResponse } from "../../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { ICalendar, ICalendarGetById, IProcessCalendar, IProcessWorkTime, IWorkTime } from "../config.interface";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})
export class Config_Calendar_Service {
    static get_by_id$(
        data: { id: number },
        alert: AlertActionService
      ): Observable<IResponse<any>> {
        return SendSocketService.send$({
          service: {
            biz: "config",
            object: "config_calendar",
            functNm: "get_by_id",
          },
          params: Object.values(data),
          alertActionService: alert,
        }).pipe(
          map((value) => {
            return {
              ...value,
              data
            };
          })
        );
      }
  static get_list$(
    data: IParamGetListCalendar,
    alert?: AlertActionService
  ): Observable<IResponse<ICalendar[]>> {
    return SendSocketService.send$({
      service: {
        biz: 'config',
        object: 'config_calendar',
        functNm: 'get_list',
      },
      params: [data.lastId, `%${(data.keySearch || '').trim()}%`,data.month,data.year],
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
  static insert$(data: IProcessCalendar, alert: AlertActionService): Observable<IResponse<null>> {
      return SendSocketService.send$({
        service: { biz: 'config', object: 'config_calendar', functNm: 'insert' },
        params: [data.date_off, data.hours_off, data.note, data.colors, data.list_work_shift],
        alertActionService: alert,
        alertSuccess: true,
      });
    }

    static update$(data: IProcessCalendar, alert: AlertActionService): Observable<IResponse<null>> {
      return SendSocketService.send$({
        service: { biz: 'config', object: 'config_calendar', functNm: 'update' },
        params: [data.id, data.date_off, data.hours_off, data.note, data.colors, data.list_work_shift],
        alertActionService: alert,
        alertSuccess: true,
      });
    }

    static delete$(data: { id: number }, alert: AlertActionService): Observable<IResponse<null>> {
      return SendSocketService.send$({
        service: { biz: 'config', object: 'config_calendar', functNm: 'delete' },
        params: [data.id],
        alertActionService: alert,
        alertSuccess: true,
      });
    }

  private static Map_get_list(data: IDataResponse[]): {
    data: ICalendar[];
    lastId: number;
  } {
    const data_map: ICalendar[] = data.map((item) => {
      return {
        lastId: item.o_1,
        id: item.o_2,
        date_off:item.o_3,
        hours_off:item.o_4,
        note:item.o_5,
        colors:item.o_6,
        create_user_id:item.o_7,
        create_user_name:item.o_8,
        create_date:item.o_9,
        type:item.o_10,
        list_work_shift_id:item.o_11,
        update_date:item.o_12,
        update_user_id:item.o_13,
        update_user_name:item.o_14
       
      };
    });
    return { data: data_map, lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id || 0 };
  }
 
}
