import { IDataResponse } from '../param.interface';
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { IOResult, IRequestInfo } from "../param.interface";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { INumberYear, IFromNumberYear } from './hrm.interface';
import { SendSocketService } from "../send_socket.service";
@Injectable({ providedIn: 'root' })
export class Hrm_NumberYearService {
    constructor() { }

    static get_list$(data: { lastId: number, key_search: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: INumberYear[], lastId: number, rowTotal: number, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'number_year', functNm: 'get_list' },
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

    static get_by_id$(data: { id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: INumberYear, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'number_year', functNm: 'get_by_id' },
            params: Object.values(data),
            alertActionService: alert
        }).pipe(
            map((value) => {
                const datamap = this.Map_get_list(value.result.proc_data.rows);
                return {
                    ...value,
                    data: this.Map_get_by_id(value.result.proc_data.rows[0])
                }
            })
        );
    }

    static insert$(
        data: IFromNumberYear,
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'number_year', functNm: 'insert' },
            params: [
                data.code,
                data.name,
                data.coefficient,
                data.effective_date,
                data.note,
                data.number_year,
            ],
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
        data: IFromNumberYear,
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'number_year', functNm: 'update' },
            params: [
                data.code,
                data.name,
                data.coefficient,
                data.effective_date,
                data.note,
                data.number_year,
                data.id,
            ],
            alertActionService: alert,
            alertSuccess: true
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data: { id: data.id || 0 }
                }
            })
        );
    }

    static delete$(data: { id: number }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'hrm', object: 'number_year', functNm: 'delete' },
            params: Object.values(data),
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

    private static Map_get_list(data: IDataResponse[]): { data: INumberYear[], lastId: number } {
        const list = data.map((item) => {
            const d: INumberYear = {
                last_id: item.o_1,
                id: item.o_2,
                code: item.o_3,
                name: item.o_4,
                coefficient: item.o_5,
                effective_date: item.o_6,
                note: item.o_7,
                update_time: item.o_8,
                update_usernm: item.o_9,
                number_year: item.o_10,
            }
            return d;
        })
        return { data: list, lastId: !list.length ? 0 : (list[list.length - 1].last_id || 0) }
    }

    private static Map_get_by_id(item: IDataResponse): INumberYear {
        const d: INumberYear = {
            id: item.o_2,
            code: item.o_3,
            name: item.o_4,
            coefficient: item.o_5,
            effective_date: item.o_6,
            note: item.o_7,
            update_time: item.o_8,
            update_usernm: item.o_9,
            number_year: item.o_10,
        }
        return d;
    }
}