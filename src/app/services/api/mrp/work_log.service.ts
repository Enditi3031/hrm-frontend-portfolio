import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import {
  IDataResponse,
  IOResult,
  IParamGetListDate,
  IRequestInfo,
} from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import {
  IParamEndDiary,
  IParamGetListWorkLog,
  IStepWorkDiary,
  IStepWorkLog,
} from "./mrp.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { TypeErrFrom } from "~/utils";
@Injectable({ providedIn: "root" })
export class Mrp_WorkLogService {
  constructor() {}

  static check$(
    data: { stepProduceCode: string; employeeCode: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { step: IStepWorkDiary };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "mrp", object: "work_log", functNm: "check" },
      params: [data.stepProduceCode, data.employeeCode],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: this.Map_check(value.result.proc_data.rows[0] || {}),
        };
      })
    );
  }

  static get_list$(
    data: IParamGetListWorkLog,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStepWorkDiary[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "mrp", object: "work_log", functNm: "get_list" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.date_start,
        data.date_end,
        data.team_code,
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

  static list$(
    data: { processId: number; process_step_id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStepWorkDiary[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "mrp", object: "work_log", functNm: "list" },
      params: [data.processId, data.process_step_id],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_list(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  static start$(
    data: { stepProduceCode: string; employeeCode: string; machineId: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "mrp", object: "work_log", functNm: "start" },
      params: [data.stepProduceCode, data.employeeCode, data.machineId],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return value;
      })
    );
  }

  static end$(
    data: IParamEndDiary,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "mrp", object: "work_log", functNm: "end" },
      params: [
        data.stepProduceCode,
        data.employeeCode,
        data.amount_complete,
        data.amount_ng,
        data.amount_fix,
        data.note,
        data.list_err.map((item) => {
          return [
            item.request_inventory_detail_id || 0,
            item.process_id,
            item.process_step_id,
            item.order_detail_id || 0,
            item.attribute_id,
            item.amount_ng,
            item.amount_fix,
            item.note,
            item.type_from,
            item.amount_good,
            item.attribute_type_id || 0,
            item.err_from || TypeErrFrom.in,
          ];
        }),
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return value;
      })
    );
  }

  private static Map_check(item: IDataResponse): { step: IStepWorkDiary } {
    const step: IDataResponse = item.o_1 || {};
    const employee: IDataResponse = item.o_2 || {};
    const start_date: IDataResponse = item.o_4 || {};
    const d: IStepWorkDiary = {
      last_id: step.o_1, // Nếu cần giữ lại
      process_step_id: step.o_2, // Chỉnh sửa thứ tự
      processId: step.o_3,
      id: step.o_4,
      code: step.o_5,
      name: step.o_6,
      index: step.o_7,
      jump: step.o_8,
      set_all: step.o_9,
      amount: step.o_10,
      time: step.o_11,
      totalTime: step.o_12,
      price: step.o_13,
      note: step.o_14,
      class_id: step.o_15,
      class_name: step.o_16,
      class_code: step.o_17,
      machineGroupId: step.o_18,
      machineGroupCode: step.o_19,
      machineGroupName: step.o_20,
      teamId: step.o_21,
      teamName: step.o_22,
      teamCode: step.o_23,
      machineId: step.o_24,
      machineCode: step.o_25,
      machineName: step.o_26,
      status: step.o_27,
      statusContent: step.o_28,
      dateStartTheory: step.o_29,
      dateEndTheory: step.o_30,
      dateStartReal: step.o_31,
      dateEndReal: step.o_32,
      amountComplete: step.o_33,
      amountNg: step.o_34,
      amountFix: step.o_35,
      amountRemain: step.o_36,
      process_step_code: step.o_37,
      order_detail_id: step.o_38, // Cập nhật thứ tự ở đây
      // time_setup: step.o_37, //kmn
      // time_ga:step.o_38, //kmn
      // coefficient_ga:step.o_39, //kmn

      diaryEmployeeId: employee.o_1,
      diaryEmployeeCode: employee.o_2,
      diaryEmployeeName: employee.o_3,
      diaryEmployeeTeamId: employee.o_4,
      diaryType: item.o_3,

      diaryMachineId: start_date.o_4 || 0,
      diaryMachineCode: start_date.o_5 || 0,
      diaryMachineName: start_date.o_6 || 0,
      diaryStart: start_date.o_7 || 0,
      diaryEnd: "",
      diaryTotalMinute: 0,
      diaryAmountComplete: 0,
      diaryAmountNg: 0,
      diaryAmountFix: 0,
      diaryNote: "",
    };
    return { step: d };
  }

  private static Map_list(data: IDataResponse[]): {
    data: IStepWorkDiary[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IStepWorkDiary = {
        lastId: item.o_1,
        process_step_id: item.o_2,
        processId: item.o_3,
        id: item.o_4,
        code: item.o_5,
        name: item.o_6,
        class_id: item.o_7,
        class_name: item.o_8,
        class_code: item.o_9,
        teamId: item.o_10,
        teamName: item.o_11,
        teamCode: item.o_12,
        diaryEmployeeId: item.o_13,
        diaryEmployeeCode: item.o_14,
        diaryEmployeeName: item.o_15,

        diaryMachineId: item.o_16,
        diaryMachineCode: item.o_17,
        diaryMachineName: item.o_18,
        diaryType: item.o_19, //0 end, 1 start
        diaryTypeContent: item.o_20,
        diaryStart: item.o_21,
        diaryEnd: item.o_22,
        diaryAmountComplete: item.o_23,
        diaryAmountNg: item.o_24,
        diaryAmountFix: item.o_25,
        diaryTotalMinute: item.o_26,
        diaryNote: item.o_27,
        time_setup: item.o_28, //kmn

        diaryEmployeeTeamId: 0,
        index: 0,
        jump: 0,
        set_all: "0",
        amount: 0,
        time: 0,
        totalTime: 0,
        price: 0,
        note: "",
        machineGroupId: 0,
        machineGroupCode: "",
        machineGroupName: "",
        machineId: 0,
        machineCode: "",
        machineName: "",
        status: "",
        statusContent: "",
        dateStartTheory: "",
        dateEndTheory: "",
        dateStartReal: "",
        dateEndReal: "",
        amountComplete: 0,
        amountNg: 0,
        amountFix: 0,
        amountRemain: 0,
        process_step_code: "",
        time_ga: item.o_29, //kmn
        coefficient_ga: item.o_30, //kmn
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].processId || 0,
    };
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IStepWorkDiary[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IStepWorkDiary = {
        lastId: item.o_1,
        process_step_id: item.o_2,
        processId: item.o_3,
        id: item.o_4,
        code: item.o_5,
        name: item.o_6,
        class_id: item.o_7,
        class_name: item.o_8,
        class_code: item.o_9,
        teamId: item.o_10,
        teamName: item.o_11,
        teamCode: item.o_12,
        diaryEmployeeId: item.o_13,
        diaryEmployeeCode: item.o_14,
        diaryEmployeeName: item.o_15,

        diaryMachineId: item.o_16,
        diaryMachineCode: item.o_17,
        diaryMachineName: item.o_18,
        diaryType: item.o_19, //0 end, 1 start
        diaryTypeContent: item.o_20,
        diaryStart: item.o_21,
        diaryEnd: item.o_22,
        diaryAmountComplete: item.o_23,
        diaryAmountNg: item.o_24,
        diaryAmountFix: item.o_25,
        diaryTotalMinute: item.o_26,
        diaryNote: item.o_27,
        time_setup: 0, //kmn

        process_code: item.o_28,
        process_step_code: item.o_29,
        product_id: item.o_30,
        product_code: item.o_31,
        product_name: item.o_32,
        draw_code: item.o_33,

        diaryEmployeeTeamId: 0,
        index: 0,
        jump: 0,
        set_all: "0",
        amount: 0,
        time: 0,
        totalTime: 0,
        price: 0,
        note: "",
        machineGroupId: 0,
        machineGroupCode: "",
        machineGroupName: "",
        machineId: 0,
        machineCode: "",
        machineName: "",
        status: "",
        statusContent: "",
        dateStartTheory: "",
        dateEndTheory: "",
        dateStartReal: "",
        dateEndReal: "",
        amountComplete: 0,
        amountNg: 0,
        amountFix: 0,
        amountRemain: 0,

        time_ga: 0, //kmn
        coefficient_ga: 0, //kmn
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : +list[list.length - 1].diaryStart || 0,
    };
  }
}
