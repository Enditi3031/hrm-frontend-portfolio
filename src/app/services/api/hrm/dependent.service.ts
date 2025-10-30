import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { IDataResponse, IOResult, IParamGetList, IParamGetListByStaff, IRequestInfo, IResponse } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { IDependents, IProcessDependents } from "./hrm.interface";

@Injectable({ providedIn: "root" })
export class Hrm_Dependent_Service {
  constructor() {}
  static get_by_staff$(
    data: IParamGetListByStaff,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IDependents[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "dependents",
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
  ): Observable<IResponse<IDependents[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "dependents",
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
    data: IProcessDependents,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "dependents", functNm: "insert" },
      params: [
        data.name_depentents,
        data.relation_staff,
        data.staff_id,
        data.tax_deduction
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
    data: IProcessDependents,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "dependents", functNm: "update" },
      params: [
        data.id,
        data.name_depentents,
        data.relation_staff,
        data.staff_id,
        data.tax_deduction,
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
      service: { biz: "hrm", object: "dependents", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IDependents>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "dependents", functNm: "get_by_id" },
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
    data: IDependents[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IDependents = {
        lastId: item.o_1,
        id: item.o_2,
        name_depentents: item.o_3,
        relation_staff: item.o_4,
        staff_id: item.o_5,
        staff_name: item.o_6,
        staff_email: item.o_7,
        staff_phone: item.o_8,
        department_code: item.o_9,
        department_name: item.o_10,
        position_code: item.o_11,
        position_name: item.o_12,
        tax_deduction: item.o_13,
        tax_deduction_name: item.o_14,
        //tax_percentage: item.o_15,
        create_name: item.o_15,
        create_date: item.o_16,
        update_name: item.o_17,
        update_date: item.o_18,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IDependents {
    const d: IDependents = {
      id: item.o_1,
      name_depentents: item.o_2,
      relation_staff: item.o_3,
      staff_id: item.o_4,
      staff_name: item.o_5,
      staff_email: item.o_6,
      staff_phone: item.o_7,
      department_code: item.o_8,
      department_name: item.o_9,
      position_code: item.o_10,
      position_name: item.o_11,
      tax_deduction: item.o_12,
      tax_deduction_name: item.o_13,
      create_name: item.o_14,
      create_date: item.o_15,
      update_name: item.o_16,
      update_date: item.o_17,
    };
    return d;
  }
  private static Map_by_staff(data: IDataResponse[]): {
    data: IDependents[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IDependents = {
        lastId: item.o_1,
        id: item.o_2,
        name_depentents: item.o_3,
        relation_staff: item.o_4,
        staff_id: item.o_5,
        staff_name: item.o_6,
        staff_email: item.o_7,
        staff_phone: item.o_8,
        department_code: item.o_9,
        department_name: item.o_10,
        position_code: item.o_11,
        position_name: item.o_12,
        tax_deduction: item.o_13,
        tax_deduction_name: item.o_14,
        create_name: item.o_15,
        create_date: item.o_16,
        update_name: item.o_17,
        update_date: item.o_18,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
}
