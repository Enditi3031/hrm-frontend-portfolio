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
import { ILateEarlyRequest } from "./late-early.interface";

@Injectable({ providedIn: "root" })
export class LateEarly_Service {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: ILateEarlyRequest[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "late_early_request",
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
      service: { biz: "hrm", object: "late_early_request", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      hrm_staff_id: number;
      tb_calendar_work_shift_id: number;
      time: number;
      request_type: string;
      reason_mod: string;
      note: string;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<ILateEarlyRequest[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "late_early_request", functNm: "insert" },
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
      hrm_staff_id: number;
      tb_calendar_work_shift_id: number;
      time: number;
      request_type: string;
      reason_mod: string;
      effective_date: string;
      status_text: string;
      note: string;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "late_early_request", functNm: "update" },
      params: [
        data.id,
        data.hrm_staff_id,
        data.tb_calendar_work_shift_id,
        data.time,
        data.request_type,
        data.reason_mod,
        data.effective_date,
        data.status_text,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: ILateEarlyRequest[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: ILateEarlyRequest = {
        last_id: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        staff_name: item.o_4,
        tb_calendar_work_shift_id: item.o_5,
        shift_note: item.o_6,
        reason_mod: item.o_7,
        status: item.o_8,
        status_text: item.o_9,
        note: item.o_10,
        request_type: item.o_11,
        time: item.o_12,
        effective_date: item.o_13,
        created_by: item.o_14,
        created_at: item.o_15,
        updated_by: item.o_16,
        updated_at: item.o_17,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }

  private static Map_get_by_id(item: IDataResponse): ILateEarlyRequest {
    return {
      id: item.o_1,
      hrm_staff_id: item.o_2,
      staff_name: item.o_3,
      tb_calendar_work_shift_id: item.o_4,
      shift_note: item.o_5,
      reason_mod: item.o_6,
      status: item.o_7,
      status_text: item.o_8,
      note: item.o_9,
      request_type: item.o_10,
      time: item.o_11,
      effective_date: item.o_12,
      created_by: item.o_13,
      created_at: item.o_14,
      updated_by: item.o_15,
      updated_at: item.o_16,
    };
  }

  static get_by_staff$(
    data: { lastId: number; keySearch: string; start_date: string; end_date: string; hrm_staff_id: number },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: ILateEarlyRequest[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "late_early_request",
        functNm: "get_by_staff",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.hrm_staff_id,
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
}
