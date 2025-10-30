import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { SendSocketService } from "../../send_socket.service";
import {
  ICalendarWorkShift,
  IGetListStaffByWorkTime,
  IProcessCalendarWorkShift,
} from "../config.interface";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class CalendarWorkShift_Service {
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<ICalendarWorkShift[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.status,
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
  static get_list_staff_by_worktime_type$(
    data: {
      lastId:number,
      keySearch:string,
      start_date:string,
      end_date:string,
      work_time_type_id:number,
      date_work:string
    },
    alert?: AlertActionService
  ): Observable<IResponse<IGetListStaffByWorkTime[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "get_list_staff_by_worktime_type",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.work_time_type_id,
        data.date_work
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const data_map = this.Map_get_list_staff_by_worktime(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: data_map.data,
          lastId: data_map.lastId,
        };
      })
    );
  }
  static get_list_me$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<ICalendarWorkShift[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "get_list_me",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.status,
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
  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<ICalendarWorkShift>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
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
  static insert$(
    data: IProcessCalendarWorkShift,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "insert",
      },
      params: [data.date_work, data.calendar_worktime_type_id, data.note],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static insert_many$(
    data: {
      date_work:string,
      calendar_worktime_type_id:number,
      note:string,
      hrm_staff_ids:number[]
    },
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "insert_many",
      },
      params: [data.date_work, data.calendar_worktime_type_id, data.note,data.hrm_staff_ids],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static update$(
    data: IProcessCalendarWorkShift,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "update",
      },
      params: [
        data.id,
        data.date_work,
        data.calendar_worktime_type_id,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static change_user_access$(
    data: { id: number; staff_id: number },
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "change_user_access",
      },
      params: [data.id, data.staff_id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static change_status$(
    data: { id: number; status: string },
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_work_shift",
        functNm: "change_status",
      },
      params: [data.id, data.status],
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
        object: "calendar_work_shift",
        functNm: "delete",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  private static Map_get_list(data: IDataResponse[]): {
    data: ICalendarWorkShift[];
    lastId: number;
  } {
    const data_map: ICalendarWorkShift[] = data.map((item) => {
      return {
        lastId: item.o_1,
        id: item.o_2,
        date_work: item.o_3,
        start_time: item.o_4,
        end_time: item.o_5,
        name_worktime_type: item.o_6,
        salary_coefficient: item.o_7,
        note: item.o_8,
        staff_id: item.o_9,
        staff_name: item.o_10,
        status: item.o_11,
        status_name: item.o_12,
        create_user_id: item.o_13,
        create_user_name: item.o_14,
        create_date: item.o_15,
        update_user_id: item.o_16,
        update_user_name: item.o_17,
        update_date: item.o_18,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id || 0,
    };
  }
  private static Map_get_list_staff_by_worktime(data: IDataResponse[]): {
    data: IGetListStaffByWorkTime[];
    lastId: number;
  } {
    const data_map: IGetListStaffByWorkTime[] = data.map((item) => {
      return {
        lastId: item.o_1,
        id: item.o_2,
        //date_work: item.o_3,
        start_time: item.o_3,
        end_time: item.o_4,
        name_worktime: item.o_5,
        salary_coefficient: item.o_6,
        note: item.o_7,
        staff_id: item.o_8,
        staff_name: item.o_9,
        staff_email: item.o_10,
        staff_phone: item.o_11,
        create_user_id: item.o_12,
        create_user_name: item.o_13,
        create_date: item.o_14,
        update_user_id: item.o_16,
        update_user_name: item.o_17,
        update_date: item.o_15,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): ICalendarWorkShift {
    return {
      lastId: item.o_1,
      id: item.o_2,
      date_work: item.o_3,
      start_time: item.o_4,
      end_time: item.o_5,
      name_worktime_type: item.o_6,
      salary_coefficient: item.o_7,
      note: item.o_8,
      staff_id: item.o_9,
      staff_name: item.o_10,
      status: item.o_11,
      status_name: item.o_12,
      create_user_id: item.o_13,
      create_user_name: item.o_14,
      create_date: item.o_15,
      update_user_id: item.o_16,
      update_user_name: item.o_17,
      update_date: item.o_18,
    };
  }
}
