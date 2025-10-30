import { IDataResponse, IParamGetList } from "./../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import {
  IParamGetListStaff,
  IParamGetListStaffByGroupPms,
  IParamInsertStaff,
  IParamUpdateStaff,
  IStaff,
} from "./hrm.interface";
import { IOResult, IRequestInfo } from "../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";

@Injectable({ providedIn: "root" })
export class Hrm_StaffService {
  constructor() {}
  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStaff[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "get_list" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date || "",
        data.end_date || "",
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
  static get_list_available_staffs$(
    data: {
      lastId:number,
      keySearch:string,
      start_date:string,
      end_date:string,
      worktime_type_id:number,
      date_work:string
    },
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStaff[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "get_list_available_staffs" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.start_date || "",
        data.end_date || "",
        data.worktime_type_id,
        data.date_work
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
  static get_list_pms_by_group$(
    data: IParamGetListStaffByGroupPms,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStaff[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "hrm",
        object: "staff",
        functNm: "get_list_pms_by_group",
      },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.groupId,
        data.type,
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
  static get_list_pms$(
    data: IParamGetListStaff,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStaff[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "get_list_pms" },
      params: [
        data.lastId,
        `%${(data.keySearch || "").trim()}%`,
        data.departmentId,
        data.positionId,
        data.teamId,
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

  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStaff;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "get_by_id" },
      params: [data.id],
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

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static block$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "block" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static insert$(
    data: IParamInsertStaff<number, string>,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "insert" },
      params: [
        data.code.trim().split(" ").join("").toUpperCase(),
        data.name,
        data.email,
        data.phone,
        data.idNo,
        data.idNoIssuedDate,
        data.idNoPlace,
        data.birthday,
        data.gender,
        data.avatar,
        data.address,
        data.note,
        data.startWorkingDate,
        data.actualWorkingDate,
        data.department_id,
        data.position_id,
        data.accountBank,
        data.numberBank,
        data.brandBank,
        data.bankId,
        data.face_img,
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: (value.result.proc_data.rows[0] || {}).o_1 },
        };
      })
    );
  }

  static update$(
    data: IParamUpdateStaff<number, string>,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<any>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "hrm", object: "staff", functNm: "update" },
      params: [
        data.id,
        //data.code.trim().split(" ").join("").toUpperCase(),
        data.name,
        data.email,
        data.phone,
        data.idNo,
        data.idNoIssuedDate,
        data.idNoPlace,
        data.birthday,
        data.gender,
        data.avatar,
        data.address,
        data.note,
        data.startWorkingDate,
        data.actualWorkingDate,
        data.department_id,
        data.position_id,
        data.accountBank,
        data.numberBank,
        data.brandBank,
        data.bankId,
        data.face_img,
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IStaff[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IStaff = {
        last_id: item.o_1,
        id: item.o_2,
        code: item.o_3,
        name: item.o_4,
        email: item.o_5,
        phone: item.o_6,
        idNo: item.o_7,
        idNoIssuedDate: item.o_8,
        idNoPlace: item.o_9,
        birthday: item.o_10,
        gender: item.o_11,
        avatar: item.o_12,
        address: item.o_13,
        note: item.o_14,
        startWorkingDate: item.o_15,
        actualWorkingDate: item.o_16,
        departmentId: item.o_17,
        departmentCode: item.o_18,
        departmentName: item.o_19,
        positionId: item.o_20,
        positionCode: item.o_21,
        positionName: item.o_22,
        accountBank: item.o_23,
        numberBank: item.o_24,
        brandBank: item.o_25,
        bankId: item.o_26,
        bankCode: item.o_27,
        bankShortName: item.o_28,
        face_img: item.o_29,
        updateName: item.o_30,
        updateDate: item.o_31,
      };
      return d;
    });
    return {
      data: list,
      lastId: !list.length ? 0 : list[list.length - 1].last_id || 0,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IStaff {
    const d: IStaff = {
      id: item.o_1,
      code: item.o_2,
      name: item.o_3,
      email: item.o_4,
      phone: item.o_5,
      idNo: item.o_6,
      idNoIssuedDate: item.o_7,
      idNoPlace: item.o_8,
      birthday: item.o_9,
      gender: item.o_10,
      avatar: item.o_11,
      address: item.o_12,
      note: item.o_13,
      startWorkingDate: item.o_14,
      actualWorkingDate: item.o_15,
      departmentId: item.o_16,
      departmentCode: item.o_17,
      departmentName: item.o_18,
      positionId: item.o_19,
      positionCode: item.o_20,
      positionName: item.o_21,
      accountBank: item.o_22,
      numberBank: item.o_23,
      brandBank: item.o_24,
      bankId: item.o_25,
      bankCode: item.o_26,
      bankShortName: item.o_27,
      face_img: item.o_28,
      updateName: item.o_29,
      updateDate: item.o_30,
    };
    return d;
  }
}
