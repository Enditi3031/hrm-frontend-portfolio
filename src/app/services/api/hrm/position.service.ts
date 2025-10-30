import { Injectable } from "@angular/core";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IRequestInfo,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IPosition } from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_PositionService {
  constructor() {}
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IPosition[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "position", functNm: "get_list" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.end_date,
        data.start_date,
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
      service: { biz: "hrm", object: "position", functNm: "delete" },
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
    
      config_allowance_ids: number[];
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "position", functNm: "insert" },
      params: [
        data.code.trim(),
        data.name.trim(),
        data.parent_id,
       
        data.config_allowance_ids,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: {
      id: number;
      code: string;
      name: string;
      parent_id: number;
      
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "position", functNm: "update" },
      params: [
        data.id,
        data.code.trim(),
        data.name.trim(),
        data.parent_id,
     
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IPosition[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IPosition = {
        last_id: item.o_1,
        id: item.o_2,
        code: item.o_3,
        name: item.o_4,
      
        parent_id: item.o_5,
        parent_name: item.o_6,
        last_update_user: item.o_7,
        update_time: item.o_8,
        
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IPosition {
    return {
      id: item.o_1,
      code: item.o_2,
      name: item.o_3,
  
      parent_id: item.o_4,
      parent_name: item.o_5,
      last_update_user: item.o_6,
      update_time: item.o_7,
      
    };
  }
}
