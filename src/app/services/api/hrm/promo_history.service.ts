import { AlertActionService } from "~/component/alert";
import { IDataResponse, IParamGetList, IResponse } from "./../param.interface";
import { Injectable } from "@angular/core";
import { IHrmProcessPromotionHistory, IHrmPromotionHistory } from "./hrm.interface";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_PromoHistoryService {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmPromotionHistory[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "promotionhistory",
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

  private static Map_get_list(data: IDataResponse[]): {
    data: IHrmPromotionHistory[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmPromotionHistory = {
        lastId: item.o_1,
        id: item.o_2,
        hrm_staff_id: item.o_3,
        hrm_staff_code: item.o_4,
        hrm_staff_name: item.o_5,
        department_code: item.o_6,
        department_name: item.o_7,
        position_code: item.o_8,
        position_name: item.o_9,
        promotion_date: item.o_10,
        old_position: item.o_11,
        new_position: item.o_12,
        promotion_type: item.o_13,
        note: item.o_14,
        create_userid: item.o_15,
        create_time: item.o_16,
        update_userid: item.o_17,
        update_time: item.o_18,
      };
      return d;
      10;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmPromotionHistory>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "promotionhistory", functNm: "get_by_id" },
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

  static insert$(
    data: Partial<IHrmProcessPromotionHistory>,
    alert: AlertActionService
  ): Observable<IResponse<IHrmProcessPromotionHistory>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "promotionhistory", functNm: "insert" },
      params: [
        data.hrm_staff_id,
        data.promotion_date,
        data.old_position,
        data.new_position,
        data.promotion_type,
        data.note,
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
    data: IHrmProcessPromotionHistory,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "promotionhistory", functNm: "update" },
      params: [
        data.id,
        data.hrm_staff_id,
        data.promotion_date,
        data.old_position,
        data.new_position,
        data.promotion_type,
        data.note,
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
      service: { biz: "hrm", object: "promotionhistory", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
}   

