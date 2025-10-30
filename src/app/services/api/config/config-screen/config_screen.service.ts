
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { IConfigScreen, IConfigScreenBrain } from "./config_screen.interface";
import { SendSocketService } from "../../send_socket.service";
import { NumberDirectiveModule } from "~/directive/number";

@Injectable({ providedIn: 'root' })
export class Config_Screen_Service {
    constructor() { }

    static get_list$(data: { lastId: string, keySearch: string }, alert?: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: IConfigScreen[], rowTotal: number; lastId: string; timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen', functNm: 'get_list' },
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
        Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: IConfigScreen, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen', functNm: 'get_by_id' },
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
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen', functNm: 'delete' },
            params: [data.id],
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

    static insert$(
        data: { code: string, name: string, note: string },
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen', functNm: 'insert' },
            params: [data.code, data.name, data.note],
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

    static update$(
        data: { code: string, name: string, note: string, id: number },
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen', functNm: 'update' },
            params: [data.code, data.name, data.note, data.id],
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


    private static Map_get_list(data: IDataResponse[]): { data: IConfigScreen[], lastId: string } {
        const data_map: IConfigScreen[] = data.map((item) => {
            return {
                lastId: item.o_1,
                id: item.o_2,
                code: item.o_3,
                name: item.o_4,
                static: item.o_5,
                note: item.o_6,
                create_time: item.o_7,
                create_name: item.o_8,
                update_time: item.o_9,
                update_usernm: item.o_10,

            };
        })
        return { data: data_map, lastId: !data_map.length ? '' : data_map[data_map.length - 1].lastId }
    }

    private static Map_get_by_id(data: IDataResponse): IConfigScreen {
        return {
            lastId: data.o_1,
            id: data.o_2,
            code: data.o_3,
            name: data.o_4,
            static: data.o_5,
            note: data.o_6,
            create_time: data.o_7,
            create_name: data.o_8,
            update_time: data.o_9,
            update_usernm: data.o_10,

        };
    }

    static insert_detail$(
        data: { screen_id: number, department_id: NumberDirectiveModule},
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen_brain', functNm: 'process' },
            params: [data.screen_id, data.department_id],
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

    static get_checked_list$(data: { lastId: number, keySearch: string, screen_id: number }, alert?: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: IConfigScreenBrain[], rowTotal: number; lastId: string; timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_screen_brain', functNm: 'get_list' },
            params: [data.lastId, `%${(data.keySearch || '').trim()}%`, data.screen_id],
            alertActionService: alert
        }).pipe(
            map((value) => {
                const data_map = this.Map_get_checked_list(value.result.proc_data.rows);
                return {
                    ...value,
                    rowTotal: value.result.proc_data.rowTotal,
                    data: data_map.data,
                    lastId: data_map.lastId
                }
            })
        );
    }

    private static Map_get_checked_list(data: IDataResponse[]): { data: IConfigScreenBrain[], lastId: string } {
        const data_map: IConfigScreenBrain[] = data.map((item) => {
            return {
                lastId: item.o_1,
                id: item.o_2,
                screen_id: item.o_3,
                department_id: item.o_4,
                create_time: item.o_5,
                create_name: item.o_6,
                update_time: item.o_7,
                update_usernm: item.o_8,
                //checked: item.o_9,

            };
        })
        return { data: data_map, lastId: !data_map.length ? '' : data_map[data_map.length - 1].lastId }
    }

}

