import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IParamGetListByStaff,
  IRequestInfo,
  IResponse,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { IHrmProcessSalaryAdvance, IHrmSalaryAdvance } from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_Salary_Advance_Service {
  constructor() {}
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmSalaryAdvance[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "advance_salary_historys",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.status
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
    data: IHrmSalaryAdvance[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmSalaryAdvance = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        hrm_staff_name: item.o_4,
        hrm_staff_email: item.o_5,
        hrm_staff_phone: item.o_6,
        advance_amount: item.o_7,
        request_date: item.o_8,
        payment_date: item.o_9,
        payment_status: item.o_10,
        payment_content: item.o_11,
        invoice_code: item.o_12,
        note: item.o_13,
        createUserId: item.o_14,
        createDate: item.o_15,
        updateUserId: item.o_16,
        updateDate: item.o_17,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  static insert$(
    data: IHrmProcessSalaryAdvance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "advance_salary_historys",
        functNm: "insert",
      },
      params: [
        data.hrm_staff_id,
        data.advance_amount,
        data.request_date,
        data.payment_status,
        data.payment_date,
        data.invoice_code,
        data.note || "",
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
    data: IHrmProcessSalaryAdvance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "advance_salary_historys",
        functNm: "update",
      },
      params: [
        data.id,
        data.hrm_staff_id,
        data.advance_amount,
        data.request_date,
        data.payment_status,
        data.payment_date,
        data.invoice_code,
        data.note || "",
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
        biz: "hrm",
        object: "advance_salary_historys",
        functNm: "delete",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_id$(
    data: { id: number },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IHrmSalaryAdvance;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "advance_salary_historys",
        functNm: "get_by_id",
      },
      params: [data.id],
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

  private static Map_get_by_id(item: IDataResponse): IHrmSalaryAdvance {
    const d: IHrmSalaryAdvance = {
      id: item.o_1,
      hrm_staff_id: item.o_2,
      hrm_staff_name: item.o_3,
      hrm_staff_email: item.o_4,
      hrm_staff_phone: item.o_5,
      advance_amount: item.o_6,
      request_date: item.o_7,
      payment_date: item.o_8,
      payment_status: item.o_9,
      payment_content: item.o_10,
      invoice_code: item.o_11,
      note: item.o_12,
      createUserId: item.o_13,
      createDate: item.o_14,
      updateUserId: item.o_15,
      updateDate: item.o_16,
    };
    return d;
  }

  static get_by_staff$(
    data: IParamGetListByStaff,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmSalaryAdvance[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "advance_salary_historys",
        functNm: "get_by_staff",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.id,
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
}
