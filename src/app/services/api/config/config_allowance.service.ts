import { Injectable } from "@angular/core";
import { IAllowance, IProcessAllowance } from "./config.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: 'root',
})
export class Config_AllowanceService {
  static get_by_id$(
      data: { id: number },
      alert: AlertActionService
    ): Observable<IResponse<IAllowance>> {
      return SendSocketService.send$({
        service: { biz: 'config', object: 'allowance', functNm: 'get_by_id' },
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
  static get_list$(
    data: {
      lastId:number,
      keySearch:string,
      start_date:string,
      end_date:string
    },
    alertActionService?: AlertActionService
  ): Observable<IResponse<IAllowance[]>> {
    return SendSocketService.send$({
      service: {
        biz: 'config',
        object: 'allowance',
        functNm: 'get_list',
      },
      params: [data.lastId, `%${(data.keySearch || '').trim()}%`, data.start_date, data.end_date],
      alertActionService: alertActionService,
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
  private static Map_get_list(data: IDataResponse[]): {
    data: IAllowance[];
    lastId: number;
  } {
    const data_map: IAllowance[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        name: item.o_3,
        note: item.o_4,
        code: item.o_6,
        type_allowance:item.o_5,
        deducted_by:item.o_7,
        amount:item.o_8,
        last_staff_name: item.o_9,
        last_date: item.o_10,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IAllowance {
      return {
        id: item.o_1,
        name: item.o_2,
        note: item.o_3,
        code:item.o_4,
        type_allowance: item.o_5,
        deducted_by:item.o_6,
        amount:item.o_7,
        last_staff_name: item.o_8,
        last_date: item.o_9,
      };
    }
    static insert$(
        data: IProcessAllowance,
        alert: AlertActionService
      ): Observable<IResponse<null>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'allowance', functNm: 'insert' },
          params: [data.name,data.note,data.type_allowance,data.deducted_by, data.amount,data.code],
          alertActionService: alert,
          alertSuccess: true,
        });
      }

      static update$(
        data: IProcessAllowance,
        alert: AlertActionService
      ): Observable<IResponse<null>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'allowance', functNm: 'update' },
          params: [data.id, data.name,data.note,data.type_allowance,data.deducted_by, data.amount,data.code],
          alertActionService: alert,
          alertSuccess: true,
        });
      }

      static delete$(data: { id: number }, alert: AlertActionService): Observable<IResponse<null>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'allowance', functNm: 'delete' },
          params: [data.id],
          alertActionService: alert,
          alertSuccess: true,
        });
      }
}
