import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { map } from 'rxjs/operators';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { SendSocketService } from '../send_socket.service';
import { IDataResponse, IParamGetList, IResponse } from '../param.interface';
import { IBank, IProcessBank } from './config.interface';


@Injectable({ providedIn: 'root' })
export class Config_ConfigBankService {
  constructor() {}

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IBank>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'bank', functNm: 'get_by_id' },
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
  ): Observable<IResponse<IBank[]>> {
    return SendSocketService.send$({
      service: {
        biz: 'config',
        object: 'bank',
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

  static insert$(data: IProcessBank, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'bank', functNm: 'insert' },
      params: [data.code, data.name, data.short_name, data.bin, data.logo],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(data: IProcessBank, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'bank', functNm: 'update' },
      params: [data.id, data.code, data.name, data.short_name, data.bin, data.logo],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static delete$(data: { id: number }, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'bank', functNm: 'delete' },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IBank[];
    lastId: number;
  } {
    const data_map: IBank[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        code: item.o_3,
        name: item.o_4,
        short_name: item.o_5,
        bin: item.o_6,
        logo: item.o_7,
        update_userid: item.o_8,
        update_time: item.o_9,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IBank {
    return {
      id: item.o_1,
      code: item.o_2,
      name: item.o_3,
      short_name: item.o_4,
      bin: item.o_5,
      logo: item.o_6,
      update_userid: item.o_7,
      update_time: item.o_8,
    };
  }
}
