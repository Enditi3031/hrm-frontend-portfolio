import { Injectable } from "@angular/core";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IRequestInfo,
  IResponse,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { IHrmDiscipline, IHrmProcessDiscipline } from "./hrm.interface";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_DisciplineService {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmDiscipline[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "discipline",
        functNm: "get_list",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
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

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmDiscipline>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "discipline", functNm: "get_by_id" },
      params: Object.values(data),
      alertActionService: alert,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: value?.result?.proc_data.rows[0],
        };
      })
    );
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmDiscipline[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmDiscipline = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        hrm_staff_name: item.o_4,
        hrm_staff_email: item.o_5,
        config_discipline_id: item.o_6,
        config_discipline_name: item.o_7,
        config_discipline_note: item.o_8,
        amount_discipline: item.o_9,
        reason: item.o_10,
        decision_no: item.o_11,
        decision_date: item.o_12,
        effective_date: item.o_13,
        signer: item.o_14,
        note: item.o_15,
        actual_amount: item.o_16,
        status_id: item.o_17,
        status_name: item.o_18,
        del_flag: item.o_19,
        create_userid: item.o_20,
        create_time: item.o_21,
        update_userid: item.o_22,
        update_time: item.o_23,
        position_code: item.o_24,
        position_name: item.o_25,
        department_code: item.o_26,
        department_name: item.o_27,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  static insert$(
    data: Partial<IHrmProcessDiscipline>,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmProcessDiscipline>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "discipline",
        functNm: "insert",
      },
      params: [
        data.hrm_staff_id,
        data.config_discipline_id,
        data.reason,
        data.decision_no,
        data.decision_date,
        data.effective_date,
        data.signer,
        data.note,
        data.actual_amount,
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
    data: IHrmProcessDiscipline,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "discipline", functNm: "update" },
      params: [
        data.id,
        data.hrm_staff_id,
        data.config_discipline_id,
        data.reason,
        data.decision_no,
        data.decision_date,
        data.effective_date,
        data.signer,
        data.note,
        data.actual_amount,
        data.status,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static delete$(
    data: {id: number},
    alert: AlertActionService
  ):Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: {biz: "hrm", object: "discipline", functNm: "delete"},
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
}
