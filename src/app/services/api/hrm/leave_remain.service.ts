import { da } from "date-fns/locale";
import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import {
  IHrmLeaveBalance,
  IHrmProcessAbsent,
  IHrmProcessLeaveBalance,
} from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_LeaveRemainService {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmLeaveBalance[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "leave_balances",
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
        // DEBUG: Log raw response
        console.log("🔧 Raw value from socket:", value);
        console.log("🔧 proc_data:", value.result?.proc_data);
        console.log("🔧 rows:", value.result?.proc_data?.rows);
        console.log("🔧 rowTotal:", value.result?.proc_data?.rowTotal);

        const rows = value.result?.proc_data?.rows || [];
        const data_map = this.Map_get_list(rows);

        console.log("🔧 After mapping:", data_map);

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
  ): Observable<IResponse<IHrmLeaveBalance>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "leave_balances", functNm: "get_by_id" },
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

  private static Map_get_by_id(item: IDataResponse): IHrmLeaveBalance {
    const d: IHrmLeaveBalance = {
      lastId: item.o_1,
      id: item.o_2,
      hrm_staff_id: item.o_3,
      hrm_staff_code: item.o_4,
      hrm_staff_name: item.o_5,
      department_code: item.o_6,
      department_name: item.o_7,
      position_code: item.o_8,
      position_name: item.o_9,
      date: item.o_10,
      total_days: item.o_11,
      used_days: item.o_12,
      remaining_days: item.o_13,
      carry_forward_days: item.o_14,
      created_by: item.o_15,
      created_at: item.o_16,
      updated_by: item.o_17,
      updated_at: item.o_18,
    };

    return d;
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmLeaveBalance[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmLeaveBalance = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        hrm_staff_code: item.o_4,
        hrm_staff_name: item.o_5,
        department_code: item.o_6,
        department_name: item.o_7,
        position_code: item.o_8,
        position_name: item.o_9,
        date: item.o_10,
        total_days: item.o_11,
        used_days: item.o_12,
        remaining_days: item.o_13,
        carry_forward_days: item.o_14,
        created_by: item.o_15,
        created_at: item.o_16,
        updated_by: item.o_17,
        updated_at: item.o_18,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  static insert$(
    data: IHrmProcessLeaveBalance,
    alert: AlertActionService
  ): Observable<IResponse<IHrmProcessLeaveBalance>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "leave_balances", functNm: "insert" },
      params: [
        data.hrm_staff_id,
        data.date,
        data.total_days,
        data.used_days,
        data.remaining_days,
        data.carry_forward_days,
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
    data: IHrmProcessLeaveBalance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "leave_balances", functNm: "update" },
      params: [
        data.id,
        data.hrm_staff_id,
        data.date,
        data.total_days,
        data.used_days,
        data.remaining_days,
        data.carry_forward_days,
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
      service: { biz: "hrm", object: "leave_balances", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
}
