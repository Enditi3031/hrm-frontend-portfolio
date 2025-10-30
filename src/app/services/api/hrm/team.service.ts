import { IDataResponse } from './../param.interface';
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { ITeam } from './hrm.interface';
import { IOResult, IRequestInfo } from "../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";

@Injectable({ providedIn: 'root' })
export class Hrm_TeamService {
    constructor() { }
    static get_list$(data: { lastId: number, key_search: string, department_id?: number }, alert?: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: ITeam[], lastId: number, rowTotal: number, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'team', functNm: 'get_list' },
            params: [
                data.lastId,
                `%${(data.key_search || '').trim()}%`,
                data.department_id || 0
            ],
            alertActionService: alert
        }).pipe(
            map((value) => {
                const datamap = this.Map_get_list(value.result.proc_data.rows);
                return {
                    ...value,
                    rowTotal: value.result.proc_data.rowTotal,
                    data: datamap.data,
                    lastId: datamap.lastId
                }
            })
        );
    }

    static delete$(data: { id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'team', functNm: 'delete' },
            params: [data.id],
            alertActionService: alert,
            alertSuccess: true
        })
    }

    static insert$(
        data: { code: string, name: string, department_id: number }, alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'team', functNm: 'insert' },
            params: [data.code.trim(), data.name.trim(), data.department_id],
            alertActionService: alert,
            alertSuccess: true
        })
    }

    static update$(
        data: { id: number; code: string, name: string, department_id: number }, alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'team', functNm: 'update' },
            params: [data.id, data.code.trim(), data.name.trim(), data.department_id],
            alertActionService: alert,
            alertSuccess: true
        })
    }

    private static Map_get_list(data: IDataResponse[]): { data: ITeam[], lastId: number } {
        const list = data.map((item) => {
            const d: ITeam = {
                lastId: item.o_1,
                id: item.o_2,
                code: item.o_3,
                name: item.o_4,
                update_time: item.o_5,
                update_usernm: item.o_6,
                department_id: item.o_7,
                department_code: item.o_8,
                department_name: item.o_9,
            }
            return d;
        })
        return { data: list, lastId: !list.length ? 0 : (list[list.length - 1].lastId || 0) }
    }
}

