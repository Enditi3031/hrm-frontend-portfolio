

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IFile, IOResult, IRequestInfo } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamInsertFile } from "./config.interface";
import { IDataResponse } from "../param.interface";
import { ContentUtils, FileBusiness, FilePath } from "~/utils";

@Injectable({ providedIn: 'root' })
export class Config_ConfigFileService {
    constructor() { }

    static delete_list$(
        data: { ids: number[] },
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_file', functNm: 'delete_list' },
            params: [data.ids],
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
        data: IParamInsertFile,
        alert: AlertActionService
    ): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_file', functNm: 'insert' },
            params: [
                data.type,
                data.pk_id,
                data.name,
                data.file_path,
                data.extension,
                data.mime,
                data.size,
                data.product_id,
                data.only_one ? '1' : '0',
                data.object_id,
                data.list_pk_id,
                data.folder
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

    static get_list$(data: {
        lastId:number;
        keySearch:string;
        type:FileBusiness;
        pkId:number;
        objectId:number;
        productId:number
    }, alert?: AlertActionService):
        Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>, data: IFile[], lastId:number; rowTotal: number; timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'config', object: 'config_file', functNm: 'get_list' },
            params: [
                data.lastId,
                ContentUtils.keySearch(data.keySearch),
                data.type,
                data.pkId,
                data.objectId,
                data.productId
            ],
            alertActionService: alert
        }).pipe(
            map((value) => {
                const datamap = this.Map_get_list(value.result.proc_data.rows);
                return {
                    ...value,
                    rowTotal: value.result.proc_data.rowTotal,
                    data: datamap.data,
                    lastId:datamap.lastId
                }
            })
        );


    }

    private static Map_get_list(data: IDataResponse[]): { data: IFile[], lastId: number } {
        const list = data.map((item) => {
            const d: IFile = {
                id: item.o_1,
                type: item.o_2,
                name: item.o_4,
                file_path:item.o_5,
                extension: item.o_6,
                mime: item.o_7,
                size: item.o_8,
                path:item.o_9
            }
            d.file=d;
            return d;
        })
        return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id }
    }

}

