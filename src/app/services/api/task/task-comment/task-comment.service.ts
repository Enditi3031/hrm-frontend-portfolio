import { IDataResponse, IParamGetList } from "../../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import {
  IParamInsertTaskComment,
  ITaskComment,
} from "./task-comment.interface";
import { da } from "date-fns/locale";

@Injectable({ providedIn: "root" })
export class Task_TaskCommentService {
  constructor() {}

  static insert$(
    data: IParamInsertTaskComment,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_comment", functNm: "insert" },
      params: [Number(data.task_id) || 0, data.content.trim()],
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

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: ITaskComment[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_comment", functNm: "get_list" },
      params: [data.lastId],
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

  static Map_get_list(data: IDataResponse[]): {
    data: ITaskComment[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: ITaskComment = {
        id: item.o_1,
        task_id: item.o_2,
        content: item.o_3,
        create_userid: item.o_4,
        create_time: item.o_5,
        user_name: item.o_6,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }
}
