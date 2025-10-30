import { Injectable } from "@angular/core";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IRequestInfo,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IHrmSalaryHistory } from "./salary.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class HistorySalary_Service {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IHrmSalaryHistory[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "salary_historys",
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

  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmSalaryHistory[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmSalaryHistory = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        hrm_staff_name: item.o_4,
        hrm_staff_mail: item.o_5,
        hrm_staff_phone: item.o_6,
        department_code: item.o_7,
        department_name: item.o_8,
        position_code: item.o_9,
        position_name: item.o_10,
        salary_circle_start: item.o_11,
        salary_circle_end: item.o_12,
        base_salary: item.o_13,
        bonus: item.o_14,
        deduction: item.o_15,
        net_salary: item.o_16,
        payment_status: item.o_17,
        payment_note: item.o_18,
        invoice_code: item.o_19,
        payment_date: item.o_20,
        note: item.o_21,
        createdBy: item.o_22,
        createdAt: item.o_23,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  static get_by_id$(
    data: { id: number },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse>;
    data: IHrmSalaryHistory;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary_historys", functNm: "get_by_id" },
      params: [Object.values(data)],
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
  private static Map_get_by_id(item: IDataResponse): IHrmSalaryHistory {
    return {
      id: item.o_1,
      hrm_staff_id: item.o_2,
      hrm_staff_name: item.o_3,
      hrm_staff_mail: item.o_4,
      hrm_staff_phone: item.o_5,
      department_code: item.o_6,
      department_name: item.o_7,
      position_code: item.o_8,
      position_name: item.o_9,
      salary_circle_start: item.o_10,
      salary_circle_end: item.o_11,
      base_salary: item.o_12,
      bonus: item.o_13,
      deduction: item.o_14,
      net_salary: item.o_15,
      payment_status: item.o_16,
      payment_note: item.o_17,
      invoice_code: item.o_18,
      payment_date: item.o_19,
      note: item.o_20,
      createdBy: item.o_21,
      createdAt: item.o_22,
    };
  }

  static insert$(
    data: {
      hrm_staff_id: number;
      salary_circle_start: string;
      salary_circle_end: string;
      base_salary: string;
      bonus: number;
      deduction: number;
      net_salary: string;
      payment_status: number;
      invoice_code: string;
      payment_date: string;
      note: string;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IHrmSalaryHistory[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary_historys", functNm: "insert" },
      params: [Object.values(data)],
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
      salary_circle_start: string;
      salary_circle_end: string;
      base_salary: string;
      bonus: number;
      deduction: number;
      net_salary: string;
      payment_status: number;
      invoice_code: string;
      payment_date: string;
      note: string;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary_historys", functNm: "update" },
      params: [
        data.id,
        data.hrm_staff_id,
        data.salary_circle_start,
        data.salary_circle_end,
        data.base_salary,
        data.bonus,
        data.deduction,
        data.net_salary,
        data.payment_status,
        data.invoice_code,
        data.payment_date,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
}
