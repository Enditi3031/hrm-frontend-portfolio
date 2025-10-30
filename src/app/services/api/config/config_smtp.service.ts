

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IOResult, IRequestInfo } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ISmtp } from "./config.interface";
import { IDataResponse } from "../param.interface";

@Injectable({ providedIn: 'root' })
export class Config_ConfigSmtpService {
    constructor() { }

    static get_list$(data: {
        lastId: number;
    }, alert?: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: ISmtp[], rowTotal: number; lastId: number; timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_smtp', functNm: 'get_list' },
            params: [data.lastId],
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

    static update$(
        data: {
            id: number,
            smtp_method: string,
            smtp_server: string,
            smtp_port: number,
            time_connect: number,
            user: string,
            password: string
        },
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_smtp', functNm: 'update' },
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

    static send_mail$(
        data: {
            email: string,
            subject: string,
            content: string,
            smtp_method: string,
            smtp_server: string,
            smtp_port: number,
            time_connect: number,
            user: string,
            password: string
        },
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_smtp', functNm: 'send_mail' },
            params: Object.values(data),
            alertActionService: alert,
            alertSuccess: true
        }).pipe(map((value) => {
            return {
                ...value,
            }
        })
        );
    }

    private static Map_get_list(data: IDataResponse[]): { data: ISmtp[], lastId: number } {
        const data_map: ISmtp[] = data.map((item) => {
            return {
                last_id: item.o_1,
                id: item.o_2,
                email: item.o_3,
                server: item.o_4,
                port: item.o_5,
                time_connect: item.o_6,
                smtp_method: item.o_7,
                password: item.o_8,
                note: item.o_9,
                smtp_type: item.o_10,
                smtp_type_name: item.o_11,
            };
        })
        return { data: data_map, lastId: !data_map.length ? 0 : data_map[data_map.length - 1].last_id }
    }
}