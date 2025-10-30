import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IParamGetList, IRequestInfo, IResponse } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";
import { IParamInsertStepProcess, IStepProcess } from "./config-processor.type";


@Injectable({ providedIn: "root" })
export class Config_ProcessStepService {
  constructor() { }
  // region get_list
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IStepProcess[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_process_step",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        data.keySearch || "",
      ],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const data_map = this.Map_get_list(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: data_map.data,
          lastId: data_map.lastId,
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
    data: IStepProcess;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_process_step",
        functNm: "get_by_id",
      },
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
  // region delete
  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_process_step",
        functNm: "delete",
      },
      params: [data.id],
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

  // region insert
  static insert$(
    data: IParamInsertStepProcess,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_process_step",
        functNm: "insert",
      },
      params: [data.code, data.name, data.note, data.department_id],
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

  // region update
  static update$(
    data: IParamInsertStepProcess,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_process_step",
        functNm: "update",
      },
      params: [data.code, data.name, data.note, data.id, data.department_id],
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
  // region Map_get_list

  private static Map_get_list(data: IDataResponse[]): {
    data: IStepProcess[];
    lastId: number;
  } {
    const data_map: IStepProcess[] = data.map((item) => {
      return {
        id: item.o_1,
        code: item.o_2,
        name: item.o_3,
        note: item.o_4,
        update_time: item.o_5,
        update_nm: item.o_6,
        department_id: item.o_7,
        department_code: item.o_8,
        department_name: item.o_9
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }
  // region Map_get_by_id
  private static Map_get_by_id(item: IDataResponse): IStepProcess {
    return {
      id: item.o_1,
      code: item.o_2,
      name: item.o_3,
      note: item.o_4,
      static: item.o_5,
      update_time: item.o_6,
      update_nm: item.o_7,
      step_processor_id: item.o_8, // Assuming this is the field for step_processor_id
      processor_id: item.o_9, // Assuming this is the field for processor_id
      department_id: item.o_10,
      department_code: item.o_11,
      department_name: item.o_12
    };
  }
}
