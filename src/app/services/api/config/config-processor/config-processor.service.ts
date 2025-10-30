import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IParamGetList, IRequestInfo } from "../../param.interface";
import { IParamInsertProcessor, IProcessor } from "./config-processor.type";
import { SendSocketService } from "../../send_socket.service";

@Injectable({ providedIn: "root" })
export class Config_ProcessorService {
  constructor() {}
  // region get_list
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IProcessor[];
    rowTotal: number;
    lastId: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_processor",
        functNm: "get_list",
      },
      params: [data.lastId, data.keySearch || ""],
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
  // region get_by_id
  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: IProcessor;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "config_processor",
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
      service: { biz: "config", object: "config_processor", functNm: "delete" },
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
    data: IParamInsertProcessor,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_processor", functNm: "insert" },
      params: [data.code, data.name, data.note],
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
    data: IParamInsertProcessor,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_processor", functNm: "update" },
      params: [data.code, data.name, data.note, data.id],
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
    data: IProcessor[];
    lastId: number;
  } {
    const data_map: IProcessor[] = data.map((item) => {
      return {
        id: item.o_1,
        code: item.o_2,
        name: item.o_3,
        note: item.o_4,
        static: item.o_5,
        update_time: item.o_6,
        update_nm: item.o_7,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }
  // region Map_get_by_id
  private static Map_get_by_id(data: IDataResponse): IProcessor {
    return {
      id: data.o_1,
      code: data.o_2,
      name: data.o_3,
      note: data.o_4,
      static: data.o_5,
      update_time: data.o_6,
      update_nm: data.o_7,
    };
  }
}
