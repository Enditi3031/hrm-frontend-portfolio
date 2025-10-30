

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IOResult, IRequestInfo } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IApp } from "./config.interface";
import { IDataResponse } from "../param.interface";

@Injectable({ providedIn: 'root' })
export class Config_ConfigAppService {
    constructor() { }

    static get_by_id$(data, alert?: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: IApp, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'application', functNm: 'get_by_id' },
            params: [1],
            alertActionService: alert
        }).pipe(
            map((value) => {
                const data_map = this.Map_get_by_id(value.result.proc_data.rows[0]);
                return {
                    ...value,
                    data: this.Map_get_by_id(value.result.proc_data.rows[0])
                }
            })
        );
    }

    static update$(
        data: {
            name: string
            tax_code: string
            phone: string
            email: string
            address: string
            title: string
            description: string
            logo: string
            shortcut: string
            id: number,
        },
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'application', functNm: 'update' },
            params: Object.values(data),
            alertActionService: alert,
            alertSuccess: true
        }).pipe(map((value) => {
            return {
                ...value,
                data: { id: (value.result.proc_data.rows[0] || {})["o_1"] }
            }
        })
        );
    }

    private static Map_get_by_id(item: IDataResponse) {
        return {
            name: item.o_1,
            tax_code: item.o_2,
            phone: item.o_3,
            email: item.o_4,
            address: item.o_5,
            title: item.o_6,
            description: item.o_7,
            logo: item.o_8,
            shortcut: item.o_9,
            create_userid: item.o_10,
            create_time: item.o_11,
            update_userid: item.o_12,
            update_time: item.o_13,
        };
    }
}