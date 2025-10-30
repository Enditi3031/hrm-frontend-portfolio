import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { IDataResponse, IParamGetList, IResponse } from "../param.interface";
import { IContract, IProcessContract } from "./config.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class Config_ContractService {
  static get_by_id$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<IResponse<IContract>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "contract", functNm: "get_by_id" },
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

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<IResponse<IContract[]>> {
    return SendSocketService.send$({
      service: {
        biz: "config",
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
    data: IProcessContract,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "contract", functNm: "insert" },
      params: [
        data.name,
        data.note,
        data.type_contract,
        +data.month_value,
        data.codeContract
      ],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  static update$(
    data: IProcessContract,
    alert: AlertActionService
  ): Observable<IResponse<null>> {
    return SendSocketService.send$({
      service: { biz: "config", object: "contract", functNm: "update" },
      params: [
        data.id,
        data.name,
        data.note,
        data.type_contract,
        +data.month_value,
        data.codeContract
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
      service: { biz: "config", object: "contract", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IContract[];
    lastId: number;
  } {
    const data_map: IContract[] = data.map((item) => {
      return {
        last_id: item.o_1,
        id: item.o_2,
        name: item.o_3,
        note: item.o_4,
        codeContract: item.o_5,
        type_contract: item.o_6 ,
        month_value: item.o_7,
        update_name: item.o_8,
        update_date: item.o_9,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id,
    };
  }

  private static Map_get_by_id(item: IDataResponse): IContract {
    return {
      id: item.o_1,
      name: item.o_2,
      note: item.o_3,
      codeContract:item.o_4,
      type_contract: item.o_5,
      month_value: item.o_6,
      update_name: item.o_7,
      update_date: item.o_8,
    };
  }
}
