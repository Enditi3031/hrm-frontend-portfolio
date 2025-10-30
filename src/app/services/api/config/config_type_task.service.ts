import { IDataResponse, IParamGetList } from "./../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamInsertTypeTask } from "./config.interface";
import { ITypeTask } from "./config.interface";

@Injectable({ providedIn: "root" })
export class Config_TypeTaskService {
  constructor() {}
  static get_list$(data: IParamGetList, alert?: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: ITypeTask[], lastId: number, rowTotal: number, timeout?: boolean }> {
      return SendSocketService.send$({
         service: { biz: "config", object: "config_type_task", functNm: "get_list" },
          params: [
              data.lastId,
             `%${( data.keySearch || '').trim()}%`
          ],
          alertActionService: alert
      }).pipe(
          map((value) => {
              const datamap = this.Map_get_list(value.result.proc_data.rows);
              return {
                  ...value,
                  rowTotal: value.result.proc_data.rowTotal,
                  data: datamap.data,
                  lastId: datamap.lastId
              }
          })
      );
  }
  

  static delete$(data: { id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
      return SendSocketService.send$({
          service: { biz: 'config', object: 'config_type_task', functNm: 'delete' },
          params: [data.id],
          alertActionService: alert,
          alertSuccess: true
      })
  }

  static insert$(
    data: IParamInsertTypeTask,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_type_task", functNm: "insert" },
      params: [data.code.trim(), data.name.trim(), data.note],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
      data: IParamInsertTypeTask, alert: AlertActionService
  ): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
      return SendSocketService.send$({
          service: { biz: 'config', object: 'config_type_task', functNm: 'update' },
          params: [data.code.trim(),data.name.trim(),data.code,data.id ],
          alertActionService: alert,
          alertSuccess: true
      })
  }

  private static Map_get_list(data: IDataResponse[]): { data: ITypeTask[], lastId: number } {
      const list = data.map((item) => {
          const d: ITypeTask = {
              lastId: item.o_1,
              id: item.o_1,
              code: item.o_2,
              name: item.o_3,
              note: item.o_4,
          }
          return d;
      })
      return { data: list, lastId: !list.length ? 0 : (list[list.length - 1].lastId || 0) }
  }
}
