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
import { IPositionAllowance } from "./position-allowance.interface";

@Injectable({ providedIn: "root" })
export class PositionAllowance_Service {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IPositionAllowance[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "position_allowance",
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
      service: { biz: "hrm", object: "position_allowance", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      hrm_position_id: number;
      config_allowance_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IPositionAllowance[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "position_allowance", functNm: "insert" },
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
      hrm_position_id: number;
      config_allowance_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "position_allowance", functNm: "update" },
      params: [data.id, data.hrm_position_id, data.config_allowance_id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IPositionAllowance[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IPositionAllowance = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_position_id: item.o_3,
        position_name: item.o_4,
        config_allowance_id: item.o_5,
        config_allowance_name: item.o_6,
        create_time: item.o_7,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IPositionAllowance {
    return {
      id: item.o_2,
      hrm_position_id: item.o_3,
      position_name: item.o_4,
      config_allowance_id: item.o_5,
      config_allowance_name: item.o_6,
      create_time: item.o_7,
    };
  }

  static get_by_position$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IPositionAllowance[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "position_allowance",
        functNm: "get_by_position",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.hrm_position_id,
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_by_position(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  private static Map_get_by_position(data: IDataResponse[]): {
    data: IPositionAllowance[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IPositionAllowance = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_position_id: item.o_3,
        position_name: item.o_4,
        config_allowance_id: item.o_5,
        config_allowance_name: item.o_6,
        create_time: item.o_7,
      };
      return d;
    });
    return {
      data: list,
      lastId: 0,
    };
  }

  static insert_many$(
    data: {
      hrm_position_id: number;
      config_allowance_ids: number[];
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IPositionAllowance[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "position_allowance",
        functNm: "insert_many",
      },
      params: [
        data.hrm_position_id,
        data.config_allowance_ids,
      ],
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
}
