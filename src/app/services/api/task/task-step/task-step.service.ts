import { IDataResponse, IResponse } from "../../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamGetListTaskMaster, ITask } from "../task-master";
import {
  IParamChangeNextStep,
  IParamGetListTaskProcess,
  IParamProcessTaskStep,
  IStepTask,
} from "./task-step.interface";

@Injectable({ providedIn: "root" })
export class Task_TaskStepService {
  constructor() {}

  static process$(
    data: IParamProcessTaskStep,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_step", functNm: "process" },
      params: [
        data.task_id,
        data.list.map((item, index) => [
          item.staff_id,
          item.step_id,
          index,
          item.task_step_id || 0,
        ]),
        data.deletes,
        data.type,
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

  static get_list$(
    data: IParamGetListTaskProcess,
    alert?: AlertActionService
  ): Observable<IResponse<IStepTask[]>> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_step", functNm: "get_list" },
      params: [data.last_id, data.task_id],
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
    data: IStepTask[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IStepTask = {
        task_step_id: item.o_1,
        id: item.o_2,
        task_id: item.o_3,
        index: item.o_4,

        create_nm: item.o_5,
        create_time: item.o_6,
        update_nm: item.o_7,
        update_time: item.o_8,
        code: item.o_9,
        name: item.o_10,
        task_code: item.o_11,
        task_name: item.o_12,
        staff_id: item.o_13,
        staff_code: item.o_14,
        staff_name: item.o_15,

        department_id: 0,
        department_code: item.o_16,
        department_name: item.o_17,
        status: item.o_18,
        status_content: item.o_19,

        processor_id: 0,
        step_processor_id: 0,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }

  static task_lead$(
    data: IParamGetListTaskMaster,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: ITask[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_master", functNm: "task_lead" },
      params: [
        data.lastId,
        `%${(data.key_search || "").trim()}%`,
        data.status || [],
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_task_lead(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  static Map_task_lead(data: IDataResponse[]): {
    data: ITask[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: ITask = {
        id: item.o_1,

        code: item.o_2,
        name: item.o_3,
        project_id: item.o_4,
        project_code: item.o_5,
        project_name: item.o_6,

        tb_config_process_procedure_id: item.o_7,
        tb_type_task_id: item.o_8,
        type_task_code: item.o_9,
        type_task_name: item.o_10,
        status: item.o_11,

        note: item.o_12,
        create_userid: item.o_13,
        create_time: item.o_14,
        update_userid: item.o_15,
        update_time: item.o_16,

        del_flag: item.o_17,
        hrm_staff_id: item.o_18,
        admin_account_staff_code: item.o_19,
        admin_account_staff_name: item.o_20,
        solution: item.o_21,

        process_step_id: item.o_22,
        reason: item.o_23,
        tb_config_processor_code: item.o_24,
        tb_config_processor_name: item.o_25,
        tb_config_process_step_code: item.o_26,

        tb_config_process_step_name: item.o_27,
        start_date: item.o_28,
        expected_date: item.o_29,
        status_content: item.o_30,
        leader_staff_id: item.o_31,

        create_users_name: item.o_32,
        update_users_name: item.o_33,
        numberOfSubTasks: item.o_34,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }
}
