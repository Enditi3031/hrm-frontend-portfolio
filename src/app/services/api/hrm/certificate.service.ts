import { Injectable } from "@angular/core";
import {
  IDataResponse,
  IOResult,
  IParamGetList,
  IRequestInfo,
} from "../param.interface";
import { AlertActionService } from "~/component/alert";
import { Observable } from "rxjs";
import { ICertificate } from "./hrm.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class Hrm_CertificateService {
  constructor() {}
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: ICertificate[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "certificates", functNm: "get_list" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date,
        data.end_date,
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

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "certificates", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: {
      certificate_name: string;
      issuer: string;
      note: string;
      tb_file_id: number;
      hrm_staff_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<ICertificate[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "certificates", functNm: "insert" },
      params: Object.values(data),
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((data) => {
        return {
          ...data,
        };
      })
    );
  }

  static update$(
    data: {
      id: number;
      certificate_name: string;
      issuer: string;
      note: string;
      tb_file_id: number;
      hrm_staff_id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "certificates", functNm: "update" },
      params: [
        data.id,
        data.certificate_name.trim(),
        data.issuer.trim(),
        data.note.trim(),
        data.tb_file_id,
        data.hrm_staff_id,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  static get_by_staff$(
    data: { lastId: number;keySearch:string; start_date: string; end_date: string; id: number },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: ICertificate[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "certificates",
        functNm: "get_by_staff",
      },
      params: [data.lastId,data.keySearch, data.start_date, data.end_date, data.id],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_by_staff(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }
  private static Map_by_staff(data: IDataResponse[]): {
    data: ICertificate[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: ICertificate = {
        last_id: item.o_1,
        id: item.o_2,
        certificate_name: item.o_3,
        issuer: item.o_4,
        note: item.o_5,
        hrm_staff_id: item.o_6,
        staff_code: item.o_7,
        staff_name: item.o_8,
        department_code: item.o_9,
        department_name: item.o_10,
        position_code: item.o_11,
        position_name: item.o_12,
        tb_file_id: item.o_13,
        created_by: item.o_14,
        created_at: item.o_15,
        updated_by: item.o_16,
        updated_at: item.o_17,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }
  private static Map_get_list(data: IDataResponse[]): {
    data: ICertificate[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: ICertificate = {
        last_id: item.o_1,
        id: item.o_2,
        certificate_name: item.o_3,
        issuer: item.o_4,
        note: item.o_5,

        hrm_staff_id: item.o_6,
        staff_code: item.o_7,
        staff_name: item.o_8,

        department_code: item.o_9,
        department_name: item.o_10,
        position_code: item.o_11,
        position_name: item.o_12,
        tb_file_id: item.o_13,
        created_by: item.o_14,
        created_at: item.o_15,
        updated_by: item.o_16,
        updated_at: item.o_17,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }
  private static Map_get_by_id(item: IDataResponse): ICertificate {
    return {
      id: item.o_1,
      certificate_name: item.o_2,
      issuer: item.o_3,
      note: item.o_4,
      hrm_staff_id: item.o_5,
      staff_code: item.o_6,
      staff_name: item.o_7,

      department_code: item.o_8,
      department_name: item.o_9,
      position_code: item.o_10,
      position_name: item.o_11,
      tb_file_id: item.o_12,
      created_by: item.o_13,
      created_at: item.o_14,
      updated_by: item.o_15,
      updated_at: item.o_16,
    };
  }
}
