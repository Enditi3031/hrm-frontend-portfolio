import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { SendSocketService } from "../send_socket.service";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IAccount, IAccountPms } from "./admin.interface";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IParamGetListByGroup,
  IRequestInfo,
} from "../param.interface";

@Injectable({ providedIn: "root" })
export class Admin_AccountService {
  constructor() { }

  static get_list$(
    data: IParamGetList,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IAccount[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "get_list" },
      params: [data.lastId, `%${(data.keySearch || "").trim()}%`],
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
  // region get_list_pms
  static get_list_pms$(
    data: IParamGetListByGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IAccountPms[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin ",
        object: "account",
        functNm: "get_list_permission",
      },
      params: [data.lastId, `%${(data.keySearch || "").trim()}%`],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_permission(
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

  // region get_list_pms_by_group
  static get_list_pms_by_group$(
    data: IParamGetListByGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IAccountPms[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin ",
        object: "account",
        functNm: "get_list_pms_by_group",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.group_id,
        data.status,
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_permission(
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
  static delete$(
    data: { id: number },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static block$(
    data: { id: number },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "block" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      username: string;
      password: string;
      name: string;
      phone: string;
      staff_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "insert" },
      params: [
        data.username.trim(),
        data.password.trim(),
        data.name.trim(),
        data.phone.trim(),
        data.staff_id || 0,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: {
      id: number;
      username: string;
      name: string;
      phone: string;
      staff_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "update" },
      params: [
        data.id,
        data.username.trim(),
        data.name.trim(),
        data.phone.trim(),
        data.staff_id || 0,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static change_password$(
    data: { username: string; password: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "change_password" },
      params: [data.username.trim(), data.password.trim()],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_email$(
    data: { account: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "account", functNm: "get_by_email" },
      params: [data.account.trim()],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IAccount[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IAccount = {
        last_id: item.o_1,
        id: item.o_2,
        name: item.o_3,
        username: item.o_4,
        phone: item.o_5,
        block: item.o_6,
        update_time: item.o_7,
        update_usernm: item.o_8,
        staff_id: item.o_9,
        staff_name: item.o_10,
        staff_code: item.o_11,
        block_content: item.o_12,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id,
    };
  }

  // region Map_get_list_permission
  private static Map_get_list_permission(data: IDataResponse[]): {
    data: IAccountPms[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IAccountPms = {
        id: item.o_1,
        staff_id: item.o_2,
        name: item.o_3,
        user_nm: item.o_4,
        staff_name: item.o_5,
        staff_code: item.o_6,
        department_name: item.o_7,
        position_name: item.o_8,
        team_name: item.o_9,
        avatar: item.o_10,
        email: item.o_11,
        phone: item.o_12,
        address: item.o_13,
        gender: item.o_14,
        permission_level: item.o_15,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id,
    };
  }
}
