
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IOResult, IParamGetList, IRequestInfo, IResponse } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ICustomer, IParamInsertCustomer } from "./config.interface";
import { IDataResponse } from "../param.interface";

@Injectable({ providedIn: 'root' })
export class Config_ConfigCustomerService {
    constructor() { }

    static get_list$(data: IParamGetList, alert?: AlertActionService):Observable<IResponse<ICustomer[]>> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_customer', functNm: 'get_list' },
            params: [data.lastId, `%${(data.keySearch || '').trim()}%`],
            alertActionService: alert
        }).pipe(
            map((value) => {
                const data_map = this.Map_get_list(value.result.proc_data.rows);
                return {
                    ...value,
                    rowTotal: value.result.proc_data.rowTotal,
                    data: data_map.data,
                    lastId: data_map.lastId
                }
            })
        );
    }

    static get_by_id$(data: { id: number }, alert: AlertActionService):
        Observable<IResponse<ICustomer>> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_customer', functNm: 'get_by_id' },
            params: Object.values(data),
            alertActionService: alert
        }).pipe(map((value) => {
            return {
                ...value,
                data: this.Map_get_by_id(value.result.proc_data.rows[0])
            }
        })
        );
    }

    static delete$(
        data: { id: number },
        alert: AlertActionService
    ): Observable<IResponse<null>> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_customer', functNm: 'delete' },
            params: [data.id],
            alertActionService: alert,
            alertSuccess: true
        })
    }

    static insert$(
        data: IParamInsertCustomer,
        alert: AlertActionService
    ): Observable<IResponse<null>> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_customer', functNm: 'insert' },
            params: [
                data.code,
                data.name,
                data.tax_code,
                data.phone,
                data.email,
                data.address,
                data.note
            ],
            alertActionService: alert,
            alertSuccess: true
        })
    }

    static update$(
        data:IParamInsertCustomer,
        alert: AlertActionService
    ): Observable<IResponse<null>> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_customer', functNm: 'update' },
            params: [
                data.code,
                data.name,
                data.tax_code,
                data.phone,
                data.email,
                data.address,
                data.note,
                data.id
            ],
            alertActionService: alert,
            alertSuccess: true
        })
    }


    private static Map_get_list(data: IDataResponse[]): { data: ICustomer[], lastId: number } {
        const data_map: ICustomer[] = data.map((item) => {
            return {
                id: item.o_1,
                code: item.o_2,
                name: item.o_3,
                tax_code: item.o_4,
                phone: item.o_5,
                email: item.o_6,
                address: item.o_7,
                note: item.o_8,
                create_userid: item.o_9,
                create_time: item.o_10,
                update_userid: item.o_11,
                update_time: item.o_12,

            };
        })
        return { data: data_map, lastId: !data_map.length ? 0 : data_map[data_map.length - 1].id }
    }

    private static Map_get_by_id(item: IDataResponse): ICustomer {
        return {
            id: item.o_1,
            code: item.o_2,
            name: item.o_3,
            tax_code: item.o_4,
            phone: item.o_5,
            email: item.o_6,
            address: item.o_1,
            note: item.o_8,
            create_userid: item.o_9,
            create_time: item.o_10,
            update_userid: item.o_11,
            update_time: item.o_12,

        };
    }

}

