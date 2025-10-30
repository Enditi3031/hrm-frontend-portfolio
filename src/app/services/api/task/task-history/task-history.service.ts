import { IDataResponse, IResponse } from "../../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamGetListTaskMaster, ITask } from "../task-master";
import {
  IHistoryTask,
  IParamGetListTaskHistory,
} from "./task-history.interface";

@Injectable({ providedIn: "root" })
export class Task_TaskHistoryService {
  constructor() {}

  static get_list$(
    data: IParamGetListTaskHistory,
    alert?: AlertActionService
  ): Observable<IResponse<IHistoryTask[]>> {
    return SendSocketService.send$({
      service: { biz: "task", object: "history", functNm: "get_list" },
      params: [data.last_id, data.key_search, data.task_id],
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
    data: IHistoryTask[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHistoryTask = {
        id: item.o_1,
        project_id: item.o_2,
        project_name: item.o_3,
        project_code: item.o_4,
        task_id: item.o_5,
        task_name: item.o_6,
        task_code: item.o_7,
        task_master_id: item.o_8,
        task_master_name: item.o_9,
        task_master_code: item.o_10,
        processor_id: item.o_11,
        process_step_id: item.o_12,
        process_step_name: item.o_13,
        process_step_code: item.o_14,
        staff_id: item.o_15,
        staff_name: item.o_16,
        staff_code: item.o_17,
        assignee_staff_id: item.o_18,
        assignee_staff_name: item.o_19,
        assignee_staff_code: item.o_20,
        date_start: item.o_21,
        date_end: item.o_22,
        status: item.o_23,
        task_type_name: item.o_24,
        task_step_json: item.o_25,
        note: item.o_26,
        reason: item.o_27,
        task_type_code: item.o_28,
        task_type_id: item.o_29,
        process_step_assignee_id: item.o_30,
        process_step_assignee_code: item.o_31,
        process_step_assignee_name: item.o_32,
        status_assignee: item.o_33,
        create_user_name: item.o_34,
        create_user_fullname: item.o_35,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }
}
