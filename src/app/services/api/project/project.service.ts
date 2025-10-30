import { IDataResponse, IParamGetList, IResponse } from "./../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamInsertProject, IProject } from "./project.interface";

@Injectable({ providedIn: "root" })
export class Project_ProjectService {

  constructor() { }

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IProject[]>> {
    return SendSocketService.send$({
      service: { biz: "project", object: "project", functNm: "get_list" },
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

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "project", object: "project", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: IParamInsertProject,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "project", object: "project", functNm: "insert" },
      params: [
        data.code.trim(),
        data.name.trim(),
        data.stage_id,
        data.status,
        data.type,
        data.customer_id,
        data.leader_id,
        data.note,
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: (value.result.proc_data.rows[0] || {})["o_1"] },
        };
      })
    );
  }
  static update$(
    data: IParamInsertProject,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "project", object: "project", functNm: "update" },
      params: [
        data.code.trim(),
        data.name.trim(),
        data.stage_id,
        data.status,
        data.type,
        data.customer_id,
        data.leader_id,
        data.note,
        data.id
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IProject[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IProject = {
        id: item.o_1,        
        code: item.o_2,
        name: item.o_3,
        stage_id: item.o_4,
        stage_code: item.o_5,
        stage_name:item.o_6,
        stage_color:item.o_7,
        status: item.o_8,
        status_content: item.o_9,
        note: item.o_10,
        create_userid: item.o_11,
        create_time: item.o_12,
        update_userid: item.o_13,
        update_time: item.o_14,
        type: item.o_15,
        type_content: item.o_16,
        customer_id: item.o_17,
        customer_code: item.o_18,
        customer_name: item.o_19,
        leader_id: item.o_20,
        leader_code: item.o_21,
        leader_name: item.o_22
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }
}
