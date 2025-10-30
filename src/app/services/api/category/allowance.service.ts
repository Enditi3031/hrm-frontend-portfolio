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
import {  IHRMAllowance } from "./allowance.interface";

@Injectable({ providedIn: "root" })
export class Allowance_Service {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IHRMAllowance[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "allowance",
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
      service: { biz: "hrm", object: "allowance", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      config_allowance_id: number;
      actual_amount: number;
      start_time: string;
      end_time: string;
      hrm_staff_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IHRMAllowance[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "allowance", functNm: "insert" },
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
      config_allowance_id: number;
      actual_amount: number;
      start_time: string;
      end_time: string;
      hrm_staff_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "allowance", functNm: "update" },
      params: [
        data.id,
        data.config_allowance_id,
        data.actual_amount,
        data.start_time,
        data.end_time,
        data.hrm_staff_id,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IHRMAllowance[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHRMAllowance = {
        lastId: item.o_1,
        id: item.o_2,
        config_allowance_ids: item.o_3,
        allowanceName: item.o_4,
        allowanceType: item.o_5,
        allowanceTypeDesc: item.o_6,
        actual_amount: item.o_7,
        start_time: item.o_8,
        end_time: item.o_9,
        hrm_staff_id: item.o_10,
        staff_name: item.o_11,
        staff_email: item.o_12,
        isDeleted: item.o_13,
        createdBy: item.o_14,
        createdAt: item.o_15,
        updatedBy: item.o_16,
        updatedAt: item.o_17,
        codeDepartment: item.o_18,
        nameDepartment: item.o_19,
        codePosition: item.o_20,
        namePosition: item.o_21,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IHRMAllowance {
    return {
      id: item.o_1,
      config_allowance_ids: item.o_2,
      allowanceName: item.o_3,
      allowanceType: item.o_4,
      allowanceTypeDesc: item.o_5,
      actual_amount: item.o_6,
      start_time: item.o_7,
      end_time: item.o_8,
      hrm_staff_id: item.o_9,
      staff_name: item.o_10,
      staff_email: item.o_11,
      isDeleted: item.o_12,
      createdBy: item.o_13,
      createdAt: item.o_14,
      updatedBy: item.o_15,
      updatedAt: item.o_16,
      codeDepartment: item.o_17,
      nameDepartment: item.o_18,
      codePosition: item.o_19,
      namePosition: item.o_20,
    };
  }
}
