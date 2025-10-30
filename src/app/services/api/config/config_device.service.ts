import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { IDevice, IProcessDevice } from "./config.interface";
import { map } from "rxjs/operators";

@Injectable({
    providedIn:'root'
})
export class ConfigDeviceService{
      constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IDevice[]>> {
    return SendSocketService.send$({
      service: {
        biz: 'admin',
        object: 'config_device',
        functNm: 'get_list',
      },
      params: [data.lastId, `%${(data.keySearch || '').trim()}%`],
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

  static insert$(data: IProcessDevice, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'admin', object: 'config_device', functNm: 'insert' },
      params: [
        data.ipadd_device,
        data.portno_device,
        data.serial_no,
        data.note,
        data.password.trim(),
        data.account,
        data.name,
        data.ipadd_hik
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(data: IProcessDevice, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'admin', object: 'config_device', functNm: 'update' },
      params: [
        data.id,
        data.ipadd_device,
        data.portno_device,
        data.serial_no,
        data.note,
        data.password.trim(),
        data.account,
        data.name,
        data.ipadd_hik
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static delete$(data: { id: number }, alert: AlertActionService): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: 'admin', object: 'config_device', functNm: 'delete' },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IDevice[];
    lastId: number;
  } {
    const data_map: IDevice[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        name: item.o_3,
        ipadd_device: item.o_4,
        portno_device: item.o_5,
        serial_no: item.o_6,
        status_device: item.o_7,
        note: item.o_8,
        create_date: item.o_9,
        create_user_id: item.o_10,
        create_user_name: item.o_11,
        update_time: item.o_12,
        update_user_id: item.o_13,
        update_user_name: item.o_14,
        account_name: item.o_15,
        ipadd_hik:item.o_16
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }
}