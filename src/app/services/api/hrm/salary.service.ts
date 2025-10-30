import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IRequestInfo,
  IResponse,
} from "../param.interface";
import {
  IHrmSalary,
  IHrmSocialInsurance,
  IProcessHrmSalary,
} from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_Salary_Service {
  constructor() {}
  static get_by_staff$(
    data: {
      lastId: number;
      keySearch: string;
      start_date: string;
      end_date: string;
      id: number;
    },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IHrmSalary[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "salary",
        functNm: "get_by_staff",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.id,
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_by_staff(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmSalary[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "salary",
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
    data: IProcessHrmSalary,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary", functNm: "insert" },
      params: [
        data.name,
        data.note,
        data.config_scale_salary_id,
        data.hrm_staff_id,
        data.actual_salary,
        data.start_time,
        data.end_time,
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
    data: IProcessHrmSalary,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary", functNm: "update" },
      params: [
        data.id,
        data.name,
        data.note,
        data.config_scale_salary_id,
        data.hrm_staff_id,
        data.actual_salary,
        data.start_time,
        data.end_time,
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
      service: { biz: "hrm", object: "salary", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmSalary>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "salary", functNm: "get_by_id" },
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
  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmSalary[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmSalary = {
        lastId: item.o_1,
        id: item.o_2,
        name: item.o_3,
        note: item.o_4,
        id_config_salary: item.o_5,
        name_config_salary: item.o_6,
        note_config_salary: item.o_7,
        //salary: item.o_8,
        staff_id: item.o_8,
        staff_code: item.o_9,
        staff_name: item.o_10,
        staff_email: item.o_11,
        staff_phone: item.o_12,
        actual_salary: item.o_13,
        time_start: item.o_14,
        time_end: item.o_15,
        department_code: item.o_16,
        department_name: item.o_17,
        position_code: item.o_18,
        position_name: item.o_19,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IHrmSalary {
    const d: IHrmSalary = {
      id: item.o_1,
      name: item.o_2,
      note: item.o_3,
      id_config_salary: item.o_4,
      name_config_salary: item.o_5,
      note_config_salary: item.o_6,
      //salary: item.o_7,
      staff_id: item.o_7,
      staff_code: item.o_8,
      staff_name: item.o_9,
      staff_email: item.o_10,
      staff_phone: item.o_11,
      actual_salary: item.o_12,
      time_start: item.o_13,
      time_end: item.o_14,
      department_code: item.o_15,
      department_name: item.o_16,
      position_code: item.o_17,
      position_name: item.o_18,
    };
    return d;
  }
  private static Map_by_staff(data: IDataResponse[]): {
    data: IHrmSalary[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmSalary = {
        lastId:item.o_1,
        id: item.o_2,
        name: item.o_3,
        note: item.o_4,
        id_config_salary: item.o_5,
        name_config_salary: item.o_6,
        note_config_salary: item.o_7,
        //salary: item.o_8,
        staff_id: item.o_8,
        staff_code: item.o_9,
        staff_name: item.o_10,
        staff_email: item.o_11,
        staff_phone: item.o_12,
        actual_salary: item.o_13,
        time_start: item.o_14,
        time_end: item.o_15,
        department_code: item.o_16,
        department_name: item.o_17,
        position_code: item.o_18,
        position_name: item.o_19,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
}
