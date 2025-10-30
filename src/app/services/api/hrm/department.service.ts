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
import { IDepartment, IDepartmentPositions } from "./hrm.interface";

@Injectable({ providedIn: "root" })
export class Hrm_DepartmentService {
  constructor() {}
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IDepartment[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "department", functNm: "get_list" },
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
      service: { biz: "hrm", object: "department", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      code: string;
      name: string;
      parent_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDepartment[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "department", functNm: "insert" },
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
    data: { id: number; code: string; name: string; parent_id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "department", functNm: "update" },
      params: [data.id, data.code.trim(), data.name.trim(), data.parent_id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IDepartment[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IDepartment = {
        last_id: item.o_1,
        id: item.o_2,
        code: item.o_3,
        name: item.o_4,
        parent_id: item.o_5,
        parent_name: item.o_8,
        last_update_username: item.o_6,
        update_time: item.o_7,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IDepartment {
    return {
      id: item.o_1,
      code: item.o_2,
      name: item.o_3,
      parent_id: item.o_4,
      parent_name: item.o_5,
      last_update_username: item.o_6,
      update_time: item.o_7,
    };
  }
  static get_list_department_position$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IDepartmentPositions[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "department",
        functNm: "get_list_department_position",
      },
      params: [],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_department_position(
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

  private static Map_get_list_department_position(data: IDataResponse[]): {
    data: IDepartmentPositions[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IDepartmentPositions = {
        id: item.o_1,
        name: item.o_2,
        parent_id: item.o_3,
        parent_name: item.o_4,
        positions: [],
      };
      return d;
    });
    return {
      data: list,
      lastId: 0,
    };
  }
}
