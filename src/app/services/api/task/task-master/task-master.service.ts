import { IDataResponse } from "../../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../../send_socket.service";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import {
  IParamInsertTaskMaster,
  ITask,
  IParamGetListTaskMaster,
} from "./task.interface";
import { da } from "date-fns/locale";
import { IParamChangeNextStep } from "../task-step/task-step.interface";

@Injectable({ providedIn: "root" })
export class Task_TaskMasterService {
  constructor() {}
  static get_list_for_subtask$(
    data: { idTaskMaster: number },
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
      service: {
        biz: "task",
        object: "task_master",
        functNm: "get_list_for_subtask",
      },
      params: [data.idTaskMaster],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_for_subtask(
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
  static get_list_for_own$(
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
      service: {
        biz: "task",
        object: "task_master",
        functNm: "get_list_for_own",
      },
      params: [
        data.lastId,
        data.status || [],
        data.start_date,
        data.end_date,
        `%${(data.key_search || "").trim()}%`,
        data.department_id || 0,
        data.project_id || 0,
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_for_own(value.result.proc_data.rows);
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
      service: { biz: "task", object: "task_master", functNm: "get_list" },
      params: [
        data.lastId,
        data.status || [],
        data.start_date,
        data.end_date,
        `%${(data.key_search || "").trim()}%`,
        data.department_id || 0,
        data.project_id || 0,
        data.process_step_id || 0,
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
  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: ITask;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_master", functNm: "get_by_id" },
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

  static change_cancel$(
    data: { id: number; reason: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_master", functNm: "change_cancel" },
      params: [data.id, data.reason],
      alertActionService: alert,
      alertSuccess: true,
    });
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
      service: { biz: "task", object: "task_master", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static insert$(
    data: IParamInsertTaskMaster,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_master", functNm: "insert" },
      params: [
        data.code.trim(),
        data.name.trim(),
        Number(data.project_id) || 0,
        Number(data.tb_config_process_procedure_id) || 0,
        Number(data.tb_type_task_id),
        data.note,
        data.hrm_staff_id !== null && data.hrm_staff_id !== undefined
          ? Number(data.hrm_staff_id)
          : null,
        data.solution,
        data.task_master_id || 0,
        data.process_step_id || 0,
        data.start_date || "",
        data.expected_date || "",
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
    data: IParamInsertTaskMaster,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "task", object: "task_master", functNm: "update" },
      params: [
        data.id,
        data.code.trim(),
        data.name.trim(),
        Number(data.project_id) || 0,
        Number(data.tb_config_process_procedure_id) || 0,
        Number(data.tb_type_task_id),
        data.note,
        data.hrm_staff_id !== null && data.hrm_staff_id !== undefined
          ? Number(data.hrm_staff_id)
          : null,
        data.solution,
        data.process_step_id || 0,
        data.start_date || "",
        data.expected_date || "",
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static Map_get_list_for_own(data: IDataResponse[]): {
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
        tb_config_process_step_id: item.o_26,
        tb_config_process_step_code: item.o_27,

        tb_config_process_step_name: item.o_28,
        start_date: item.o_29,
        expected_date: item.o_30,
        status_content: item.o_31,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }

  static Map_get_list(data: IDataResponse[]): {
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

        create_users_name: item.o_31,
        update_users_name: item.o_32,
        numberOfSubTasks: item.o_33,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
  }
  static Map_get_by_id(data: IDataResponse): ITask {
    return {
      id: data.o_1,

      code: data.o_2,
      name: data.o_3,
      project_id: data.o_4,
      project_code: data.o_5,
      project_name: data.o_6,

      tb_config_process_procedure_id: data.o_7,
      tb_type_task_id: data.o_8,
      type_task_code: data.o_9,
      type_task_name: data.o_10,
      status: data.o_11,

      note: data.o_12,
      create_userid: data.o_13,
      create_time: data.o_14,
      update_userid: data.o_15,
      update_time: data.o_16,

      del_flag: data.o_17,
      hrm_staff_id: data.o_18,
      admin_account_staff_code: data.o_19,
      admin_account_staff_name: data.o_20,
      solution: data.o_21,

      process_step_id: data.o_22,
      reason: data.o_23,
      files: data.o_24 || [],
      tb_config_processor_code: data.o_25,
      tb_config_processor_name: data.o_26,

      tb_config_process_step_code: data.o_27,
      tb_config_process_step_name: data.o_28,

      start_date: data.o_29,
      expected_date: data.o_30,
      status_content: data.o_31,
      task_master_id: data.o_32,
      task_master_code: data.o_33,
      task_master_name: data.o_34,

      numberOfSubTasks:data.o_35 || 0
    };
  }
  static Map_get_list_for_subtask(data: IDataResponse[]): {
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
        task_master_id: item.o_31,

        task_master_code: item.o_32,
        task_master_name: item.o_33,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].id || 0,
    };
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

  static change_next_step$(
    data: IParamChangeNextStep,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "task",
        object: "task_master",
        functNm: "change_next_step",
      },
      params: [
        data.id,
        data.solution || "",
        data.hrm_staff_id || 0,
        data.process_step_id || 0,
        data.status_task || "",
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
}
