    import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { map } from 'rxjs/operators';
import { AlertActionService } from '~/component/alert';
import { IDataResponse, IParamGetList, IResponse } from '../param.interface';
import { IDiscipline, IProcessDiscipline } from './config.interface';
import { SendSocketService } from '../send_socket.service';


@Injectable({ providedIn: 'root' })
export class Config_ConfigDisciplineService {
  constructor() {}

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IDiscipline>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'discipline', functNm: 'get_by_id' },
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
  ): Observable<IResponse<IDiscipline[]>> {
    return SendSocketService.send$({
      service: {
        biz: 'config',
        object: 'discipline',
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

  static insert$(data: IProcessDiscipline, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'discipline', functNm: 'insert' },
      params: [data.discipline_name, data.note,data.amount_discipline,data.discipline_code],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(data: IProcessDiscipline, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'discipline', functNm: 'update' },
      params: [data.id, data.discipline_name, data.note,data.amount_discipline,data.discipline_code],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static delete$(data: { id: number }, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'config', object: 'discipline', functNm: 'delete' },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IDiscipline[];
    lastId: number;
  } {
    const data_map: IDiscipline[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        discipline_name: item.o_3,
        note: item.o_4,
        discipline_code: item.o_5,
        amount_discipline: item.o_6,
        staff_name: item.o_7,
        date: item.o_8,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IDiscipline {
    return {
      id: item.o_1,
      discipline_name: item.o_2,
      note: item.o_3,
      discipline_code: item.o_4,
      amount_discipline: item.o_5,
      staff_name: item.o_6,
      date: item.o_7,
    };
  }
}
