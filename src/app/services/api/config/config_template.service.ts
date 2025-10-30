import { IParamGetList } from './../param.interface';


import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IOResult, IRequestInfo } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamInsertTemplate, ITemplatePrint } from "./config.interface";
import { IDataResponse } from "../param.interface";

@Injectable({ providedIn: 'root' })
export class Config_ConfigTemplateService {
    constructor() { }

    static get_list$(data: {lastId: number;keySearch: string;group:string}, alert?: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: ITemplatePrint[], rowTotal: number; lastId: number; timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_template', functNm: 'get_list' },
            params: [data.lastId, `%${(data.keySearch || '').trim()}%`, data.group || ''],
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

    static get_list_group$():
        Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: string[], rowTotal: number;  timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_template', functNm: 'get_list_group' },
            params: []
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    rowTotal: value.result.proc_data.rowTotal,
                    data:value.result.proc_data.rows.map((item)=>{return item.o_1 || ''}),
                }
            })
        );
    }

    static get_by_id$(data: { id: number }, alert: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: ITemplatePrint, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_template', functNm: 'get_by_id' },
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
            service: { biz: 'config', object: 'config_template', functNm: 'delete' },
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
        data: IParamInsertTemplate,
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_template', functNm: 'insert' },
            params: [
                data.code,
                data.name,
                data.detail_vi,
                data.detail_en,
                data.detail_jp,
                data.note,
                data.template_type,
                data.group || ''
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
        data: IParamInsertTemplate,
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_template', functNm: 'update' },
            params: [
                data.code,
                data.name,
                data.detail_vi,
                data.detail_en,
                data.detail_jp,
                data.note,
                data.template_type,
                data.group || '',
                data.id
            ],
            alertActionService: alert,
            alertSuccess: true
        })
    }


    private static Map_get_list(data: IDataResponse[]): { data: ITemplatePrint[], lastId: number } {
        const data_map: ITemplatePrint[] = data.map((item) => {
            return {
                last_id: item.o_1,
                id: item.o_2,
                code: item.o_3,
                name: item.o_4,

                detail_vi: item.o_5,
                detail_en: item.o_6,
                detail_jp: item.o_7,
                note: item.o_8,

                update_time: item.o_9,
                update_nm: item.o_10,

                template_type: item.o_11,
                template_type_name: item.o_12,
                group:item.o_13 || ''


            };
        })
        return { data: data_map, lastId: !data_map.length ? 0 : data_map[data_map.length - 1].last_id }
    }

    private static Map_get_by_id(item: IDataResponse): ITemplatePrint {
        return {
            last_id: item.o_1,
            id: item.o_2,
            code: item.o_3,
            name: item.o_4,

            detail_vi: item.o_5,
            detail_en: item.o_6,
            detail_jp: item.o_7,
            note: item.o_8,

            update_time: item.o_9,
            update_nm: item.o_10,

            template_type: item.o_11,
            template_type_name: item.o_12,
            group:item.o_13 || ''

        };
    }

}

