import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IRequestInfo, IResponse } from "../../param.interface";
import { IParamInsertStepProcessor } from "./config-process-procedure.type";
import { SendSocketService } from "../../send_socket.service";
import { IStepProcess } from "../config-process-step/config-processor.type";

@Injectable({ providedIn: "root" })
export class Config_ProcessProcedureService {

  constructor() { }

  static get_list$(
    data: {processor_id:number},
    alert?: AlertActionService
  ): Observable<IResponse<IStepProcess[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_process_procedure",
        functNm: "get_list",
      },
      params: [
        data.processor_id,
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

  static process$(
    data: IParamInsertStepProcessor,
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
        object: "config_process_procedure",
        functNm: "process",
      },
      params: [
        data.processor_id,
        data.list.map((item, index) => [
          item.step_id,
          index,
          item.department_id,
          item.step_processor_id || 0,
        ]),
        data.deletes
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

  private static Map_get_list(data: IDataResponse[]): {
    data: IStepProcess[];
    lastId: number;
  } {
    const data_map: IStepProcess[] = data.map((item) => {
      return {
        step_processor_id: item.o_1,
        id: item.o_2,
        processor_id: item.o_3, 
        update_time: item.o_4,
        update_nm: item.o_5,
        code: item.o_6,
        name: item.o_7,
        department_id: item.o_8,
        department_code: item.o_9,
        department_name: item.o_10
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }

}
