import { da } from "date-fns/locale";
import { Injectable } from "@angular/core";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { SendSocketService } from "../send_socket.service";
import {
  IParamGetList,
  IRequestInfo,
  IOResult,
  IDataResponse,
} from "../param.interface";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import {
  IWorktimeStaff,
  IWorktimeStaffWithList,
} from "./worktime-staff.interface";

@Injectable({ providedIn: "root" })
export class Checkin_Service {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IWorktimeStaff[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "worktime_staffs",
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
      service: { biz: "hrm", object: "worktime_staffs", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      time_start: string;
      time_end: string;
      note: string;
      hrm_staff_id: number;
      tb_calendar_work_shift_id: number;
      reason_start_mod: string;
      reason_end_mod: string;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IWorktimeStaff[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "worktime_staffs", functNm: "insert" },
      params: Object.values(data),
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
    data: {
      id: number;
      time_start_mod: string;
      time_end_mod: string;
      time_start: string;
      time_end: string;
      note: string;
      hrm_staff_id: number;
      tb_calendar_work_shift_id: number;
      reason_start_mod: string;
      reason_end_mod: string;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "worktime_staffs", functNm: "update" },
      params: [
        data.id,
        data.time_start_mod,
        data.time_end_mod,
        data.time_start,
        data.time_end,
        data.note,
        data.hrm_staff_id,
        data.tb_calendar_work_shift_id,
        data.reason_start_mod,
        data.reason_end_mod,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IWorktimeStaff[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IWorktimeStaff = {
        last_id: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        staff_name: item.o_4,
        work_date: item.o_5,
        tb_calendar_work_shift_id: item.o_6,
        shift_name: item.o_7,
        check_in_time: item.o_8,
        check_out_time: item.o_9,
        time_start_mod: item.o_10,
        reason_start_mod: item.o_11,
        time_end_mod: item.o_12,
        reason_end_mod: item.o_13,
        confirmation_status: item.o_14,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IWorktimeStaff {
    return {
      last_id: item.o_1,
      id: item.o_2,
      hrm_staff_id: item.o_3,
      staff_name: item.o_4,
      staff_code: item.o_5,
      tb_calendar_work_shift_id: item.o_6,
      shift_name: item.o_7,
      time_start: item.o_8,
      time_end: item.o_9,
      effective_date: item.o_10,
      check_in_time: item.o_11,
      check_out_time: item.o_12,
      time_start_mod: item.o_13,
      check_in_device_ip: item.o_14,
      reason_start_mod: item.o_15,
      time_end_mod: item.o_16,
      check_out_device_ip: item.o_17,
      reason_end_mod: item.o_18,
      confirmation_status: item.o_19,
      status_display: item.o_20,
      note: item.o_21,
      updated_by_id: item.o_22,
      updated_by_name: item.o_23,
      updated_at: item.o_24,
    };
  }

  static get_staff_worktime$(
    data: { lastId: number; month: string },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IWorktimeStaff[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "worktime_staffs",
        functNm: "get_staff_worktime",
      },
      params: [data.lastId, data.month],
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
  static get_list_staff_worktime$(
    data: { lastId: number; month: string; status: string },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IWorktimeStaffWithList[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "worktime_staffs",
        functNm: "get_list_staff_worktime",
      },
      params: [data.lastId, data.month, data.status],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_staff_worktime(
          value.result.proc_data.rows
        );
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }
  private static Map_get_list_staff_worktime(data: IDataResponse[]): {
    data: IWorktimeStaffWithList[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const staffWorktime: IWorktimeStaffWithList = {
        last_id: item.o_1,
        id: item.o_2,
        staff_name: item.o_3,
        staff_code: item.o_4,

        worktime_list: item.o_5 || [],
      };
      return staffWorktime;
    });

    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }

  static accept_worktime$(
    data: { id: number[] },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "worktime_staffs",
        functNm: "accept_worktime",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
}
