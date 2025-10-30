import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IParamGetListByStaff,
  IRequestInfo,
  IResponse,
} from "../param.interface";
import {
  IHrmSocialInsurance,
  IProcessHrmSocialInsurance,
} from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_Social_Insurance_Service {
  constructor() {}
  static get_by_staff$(
    data: IParamGetListByStaff,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IHrmSocialInsurance[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "socialinsurance",
        functNm: "get_by_staff",
      },
      params: [data.lastId, data.start_date, data.end_date, data.id],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IHrmSocialInsurance[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "socialinsurance",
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
  static insert$(
    data: IProcessHrmSocialInsurance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "socialinsurance", functNm: "insert" },
      params: [
        data.hrm_staff_id,
        data.config_insurance_id,
        data.start_date,
        data.end_date,
        data.amount,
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
    data: IProcessHrmSocialInsurance,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "socialinsurance", functNm: "update" },
      params: [
        data.id,
        data.hrm_staff_id,
        data.config_insurance_id,
        data.start_date,
        data.end_date,
        data.amount,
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
      service: { biz: "hrm", object: "socialinsurance", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmSocialInsurance>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "socialinsurance", functNm: "get_by_id" },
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
    data: IHrmSocialInsurance[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmSocialInsurance = {
        lastId: item.o_1,
        id: item.o_2,
        staff_id: item.o_3,
        id_config_insurance: item.o_4,
        name_config_insurance: item.o_5,
        staff_name: item.o_6,
        staff_email: item.o_7,
        staff_phone: item.o_8,
        deparment_code: item.o_9,
        deparment_name: item.o_10,
        position_code: item.o_11,
        position_name: item.o_12,
        start_date: item.o_13,
        end_date: item.o_14,
        amount: item.o_15,
        note: item.o_16,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IHrmSocialInsurance {
    const d: IHrmSocialInsurance = {
      id: item.o_1,
      staff_id: item.o_2,
      id_config_insurance: item.o_3,
      name_config_insurance: item.o_4,
      staff_name: item.o_5,
      staff_email: item.o_6,
      staff_phone: item.o_7,
      deparment_code: item.o_8,
      deparment_name: item.o_9,
      position_code: item.o_10,
      position_name: item.o_11,
      start_date: item.o_12,
      end_date: item.o_13,
      amount: item.o_14,
      note: item.o_15,
    };
    return d;
  }
  
}
