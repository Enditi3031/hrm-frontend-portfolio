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
import { IDepartmentPositions, PositionArray } from "./hrm.interface";

@Injectable({ providedIn: "root" })
export class Hrm_MainService {
  constructor() {}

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

  static get_list_department_position$(alert?: AlertActionService): Observable<{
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
      // THAY ĐỔI: Đảm bảo positions là array đúng cấu trúc
      let positions: PositionArray[] = [];

      if (item.o_5 && Array.isArray(item.o_5)) {
        positions = item.o_5.map((pos: any) => ({
          id: pos.id || pos.position_id || 0,
          name: pos.position_name || pos.name || "",
          parent_id: item.o_1, 
          level: 2,
        }));
      }

      const d: IDepartmentPositions = {
        id: item.o_1,
        name: item.o_2,
        parent_id: item.o_3,
        parent_name: item.o_4,
        positions: positions,
      };
      return d;
    });

    const lastId = !list.length ? 0 : list[list.length - 1].id || 0;

    return {
      data: list,
      lastId,
    };
  }
}
