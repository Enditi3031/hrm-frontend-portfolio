import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { IAbsent, IProcessAbsent } from "./config.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
    providedIn:'root'
})
export class Config_AbsentService{
     constructor() {}
    
      static get_by_id$(
        data: { id: number },
        alert: AlertActionService
      ): Observable<IResponse<IAbsent>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'absent', functNm: 'get_by_id' },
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
        data: IParamGetList,
        alert?: AlertActionService
      ): Observable<IResponse<IAbsent[]>> {
        return SendSocketService.send$({
          service: {
            biz: 'config',
            object: 'absent',
            functNm: 'get_list',
          },
          params: [data.lastId, `%${(data.keySearch || '').trim()}%`, data.start_date, data.end_date],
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
    
      static insert$(data: IProcessAbsent, alert: AlertActionService): Observable<IResponse<null>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'absent', functNm: 'insert' },
          params: [ data.name, data.note, data.type_absent, data.codeAbsent],
          alertActionService: alert,
          alertSuccess: true,
        });
      }
    
      static update$(data: IProcessAbsent, alert: AlertActionService): Observable<IResponse<null>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'absent', functNm: 'update' },
          params: [data.id, data.name, data.note, data.type_absent,data.codeAbsent],
          alertActionService: alert,
          alertSuccess: true,
        });
      }
    
      static delete$(data: { id: number }, alert: AlertActionService): Observable<IResponse<null>> {
        return SendSocketService.send$({
          service: { biz: 'config', object: 'absent', functNm: 'delete' },
          params: [data.id],
          alertActionService: alert,
          alertSuccess: true,
        });
      }
    
      private static Map_get_list(data: IDataResponse[]): {
        data: IAbsent[];
        lastId: number;
      } {
        const data_map: IAbsent[] = data.map((item) => {
          return {
            last_id: item.o_1,
            id: item.o_2,
            name: item.o_3,
            note: item.o_4,
            codeAbsent: item.o_5,
            type_absent: item.o_6,
            name_type_absent: item.o_7,
            last_update_name: item.o_8,
            last_update_date: item.o_9,
            create_date: item.o_10
          };
        });
        return {
          data: data_map,
          lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
        };
      }
    
      private static Map_get_by_id(item: IDataResponse): IAbsent {
        return {
          id: item.o_1,
          name: item.o_2,
          note: item.o_3,
          codeAbsent: item.o_4,
          type_absent: item.o_5,
          name_type_absent: item.o_6,
          last_update_name: item.o_7,
          last_update_date: item.o_8,
          create_date:item.o_9
        };
      }
}