import { Injectable } from "@angular/core";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IProcessWorkTimeType, IWorkTimeType } from "./config.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
// thiet lap ca lam viec
export class Config_WorkTime_TypeService {
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IWorkTimeType[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_worktime_type",
        functNm: "get_list",
      },
      params: [data.lastId, `%${(data.keySearch || "").trim()}%`],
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
  ): Observable<IResponse<IWorkTimeType>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_worktime_type",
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
  static insert$(
    data: IProcessWorkTimeType,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_worktime_type",
        functNm: "insert",
      },
      params: [
        data.nameWorkTimeType,
        data.start_time,
        data.end_time,
        data.salary_coefficient,
        data.note,
        data.start_add,
        data.end_add,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessWorkTimeType,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_worktime_type",
        functNm: "update",
      },
      params: [
        data.id,
        data.nameWorkTimeType,
        data.start_time,
        data.end_time,
        data.salary_coefficient,
        data.note,
        data.start_add,
        data.end_add,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
        object: "calendar_worktime_type",
        functNm: "delete",
      },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  private static Map_get_list(data: IDataResponse[]): {
    data: IWorkTimeType[];
    lastId: number;
  } {
    const data_map: IWorkTimeType[] = data.map((item) => {
      return {
        lastId: item.o_1,
        id: item.o_2,
        nameWorkTimeType: item.o_3,
        start_time: item.o_4,
        end_time: item.o_5,
        note: item.o_6,
        salary_coefficient: item.o_7,
        start_add: item.o_8,
        end_add: item.o_9,
        create_user_id: item.o_10,
        create_user_name: item.o_11,
        create_date: item.o_12,
        update_date: item.o_13,
        update_user_id: item.o_14,
        update_user_name: item.o_15,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IWorkTimeType {
    return {
      lastId: item.o_1,
      id: item.o_2,
      nameWorkTimeType: item.o_3,
      start_time: item.o_4,
      end_time: item.o_5,
      note: item.o_6,
      salary_coefficient: item.o_7,
      start_add: item.o_8,
      end_add: item.o_9,
      create_user_id: item.o_10,
      create_user_name: item.o_11,
      create_date: item.o_12,
      update_date: item.o_13,
      update_user_id: item.o_14,
      update_user_name: item.o_15,
    };
  }
}
