import { Injectable } from "@angular/core";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IParamGetListByStaff,
  IRequestInfo,
  IResponse,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { IHrmAbsent, IHrmProcessAbsent } from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_AbsentService {
  constructor() {}
  static get_by_staff$(
    data: IParamGetListByStaff, 
    alert?: AlertActionService
  ): Observable<IResponse<IHrmAbsent[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "absent",
        functNm: "get_by_staff",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.status,
        data.id,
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
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmAbsent[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "absent",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.status,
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
  static insert$(
    data: IHrmProcessAbsent,
    alert: AlertActionService
  ): Observable<IResponse<IHrmProcessAbsent>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "absent", functNm: "insert" },
      params: [
        data.config_absent_id,
        data.note,
        data.day_absent,
        data.hrm_staff_id,
        data.datestart_off,
        
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: value?.result?.proc_data.rows[0],
        };
      })
    );
  }

  static update$(
    data: IHrmProcessAbsent,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "absent", functNm: "update" },
      params: [
        data.id,
        data.config_absent_id,
        data.note,
        data.day_absent,
        data.hrm_staff_id,
        data.status,
        data.note_refuse,
        data.datestart_off,
        data.type_absent,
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
      service: { biz: "hrm", object: "absent", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmAbsent>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "absent", functNm: "get_by_id" },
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
  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmAbsent[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmAbsent = {
        lastId: item.o_1,
        id: item.o_2,
        id_config_absent: item.o_3,
        name_config_absent: item.o_4,
        note: item.o_5,
        day_absent: item.o_6,
        hrm_staff_id: item.o_7,
        hrm_staff_name: item.o_8,
        hrm_staff_email: item.o_9,
        hrm_staff_phone: item.o_10,
        department_name: item.o_11,
        department_id: item.o_12,
        position_name: item.o_13,
        position_id: item.o_14,
        status_id: item.o_15,
        status_name: item.o_16,
        note_defuse: item.o_17,
        createUserId: item.o_18,
        createDate: item.o_19,
        updateUserId: item.o_20,
        updateDate: item.o_21,
        datestart_off: item.o_22,
        type_absent: item.o_23,
        type_absent_name: item.o_24,
        deduct_flags: item.o_25,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IHrmAbsent {
    const d: IHrmAbsent = {
      id: item.o_1,
      id_config_absent: item.o_2,
      name_config_absent: item.o_3,
      note: item.o_4,
      day_absent: item.o_5,
      hrm_staff_id: item.o_6,
      hrm_staff_name: item.o_7,
      hrm_staff_email: item.o_8,
      hrm_staff_phone: item.o_9,
      department_name: item.o_10,
      department_id: item.o_11,
      position_name: item.o_12,
      position_id: item.o_13,
      status_id: item.o_14,
      status_name: item.o_15,
      note_defuse: item.o_16,
      createUserId: item.o_17,
      createDate: item.o_18,
      updateUserId: item.o_19,
      updateDate: item.o_20,
      type_absent: item.o_22,
      datestart_off: item.o_21,
      type_absent_name:item.o_23,
      deduct_flags:item.o_24

    };
    return d;
  }
}
