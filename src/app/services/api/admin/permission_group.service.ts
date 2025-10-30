
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { SendSocketService } from "../send_socket.service";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IPermissionGroup } from "./admin.interface";
import { IOResult, IRequestInfo } from "../param.interface";

@Injectable({ providedIn: 'root' })
export class Admin_PermissionGroupService {
    constructor() { }
    static get_list$(data: { lastId: number, key_search: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: IPermissionGroup[], lastId: number, rowTotal: number, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'permission_group', functNm: 'get_list' },
            params: Object.values(data),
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
    static get_by_id$(data: { id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: IPermissionGroup, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'permission_group', functNm: 'get_by_id' },
            params: Object.values(data),
            alertActionService: alert,
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data: this.Map_get_by_id(value.result.proc_data.rows[0])
                }
            })
        );
    }

    static insert$(data: { code: string, name: string, note: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: null, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'permission_group', functNm: 'insert' },
            params: Object.values(data),
            alertActionService: alert,
            alertSuccess: true
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data: null
                }
            })
        );
    }
    static update$(data: { code: string, name: string, note: string, id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: null, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'permission_group', functNm: 'update' },
            params: Object.values(data),
            alertActionService: alert,
            alertSuccess: true
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data: null
                }
            })
        );
    }

    static delete$(data: { id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'permission_group', functNm: 'delete' },
            params: [data.id],
            alertActionService: alert,
            alertSuccess: true
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data: { id: (value.result.proc_data.rows[0] || {})["o_1"] }
                }
            })
        );
    }

    private static Map_get_list(data: any[]): { data: IPermissionGroup[], lastId: number } {
        const list = data.map((item) => {
            const d: IPermissionGroup = {
                last_id: item["o_1"],
                id: item["o_2"],
                code: item["o_3"],
                name: item["o_4"],
                note: item["o_5"],
                update_time: item["o_6"],
                update_usernm: item["o_7"],
            }
            return d;
        })
        return { data: list, lastId: !list.length ? 0 : (list[list.length - 1].last_id || 0) }
    }

    private static Map_get_by_id(item: any): IPermissionGroup {
        const d: IPermissionGroup = {
            id: item["o_2"],
            code: item["o_3"],
            name: item["o_4"],
            note: item["o_5"],
            update_time: item["o_6"],
            update_usernm: item["o_7"],
        }
        return d;
    }

}

