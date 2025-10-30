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
  IHrmContract,
  IHrmProcessContract,
  IHrmSalary,
  IHrmSocialInsurance,
  IProcessHrmSalary,
} from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_Contract_Service {
  constructor() {}
  static get_by_staff$(
    data: IParamGetListByStaff,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IHrmContract[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "contract",
        functNm: "get_by_staff",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
        data.id,
      ],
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
  ): Observable<IResponse<IHrmContract[]>> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "contract",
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
    data: IHrmProcessContract,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "contract", functNm: "insert" },
      params: [ 
        data.code_contract,
        data.config_contract_id,
        data.time,
        data.start_time,
        data.staff_id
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
    data: IHrmProcessContract,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "contract", functNm: "update" },
      params: [
        data.id,
        data.code_contract,
        data.config_contract_id,
        data.time,
        data.start_time,
        data.staff_id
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
      service: { biz: "hrm", object: "contract", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IHrmContract>> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "contract", functNm: "get_by_id" },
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
    data: IHrmContract[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IHrmContract = {
        lastId: item.o_1,
        id: item.o_2,
        code_contract: item.o_3,
        config_contract_id: item.o_4,
        config_contract_name: item.o_5,
        config_contract_type: item.o_6,
        month_value: item.o_7,
        time_start_contract: item.o_8,
        time_end_contract: item.o_9,
        staff_id: item.o_10,
        staff_code: item.o_11,
        staff_name: item.o_12,
        staff_email: item.o_13,
        staff_phone: item.o_14,
        time_start: item.o_15,
        time_end: item.o_16,
        department_code: item.o_17,
        department_name: item.o_18,
        position_code: item.o_19,
        position_name: item.o_20,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].lastId || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): IHrmContract {
    const d: IHrmContract = {
      id: item.o_1,
      code_contract: item.o_2,
      config_contract_id: item.o_3,
      config_contract_name: item.o_4,
      config_contract_type: item.o_5,
      month_value: item.o_6,
      time_start_contract: item.o_7,
      time_end_contract: item.o_8,
      staff_id: item.o_9,
      staff_code: item.o_10,
      staff_name: item.o_11,
      staff_email: item.o_12,
      staff_phone: item.o_13,
      time_start: item.o_14,
      time_end: item.o_15,
      department_code: item.o_16,
      department_name: item.o_17,
      position_code: item.o_18,
      position_name: item.o_19,
    };
    return d;
  }
}
