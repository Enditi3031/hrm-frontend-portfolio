import { IDataResponse, IResponse } from "./../param.interface";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IStaffProject } from "./project.interface";

@Injectable({ providedIn: "root" })
export class Project_ProjectStaffService {

    constructor() { }

    static get_list$(
        data: {lastId:number, project_id:number},
        alert?: AlertActionService
    ): Observable<IResponse<IStaffProject[]>> {
        return SendSocketService.send$({
            service: { biz: "project", object: "project_staff", functNm: "get_list" },
            params: [data.lastId,data.project_id],
            alertActionService: alert,
        }).pipe(
            map((value) => {
                const datamap = this.Map_get_list(value.result.proc_data.rows);
                return {
                    ...value,
                    rowTotal: value.result.proc_data.rowTotal,
                    data: datamap.data,
                    lastId: datamap.lastId,
                };
            })
        );
    }

    static delete$(
        data: { id: number },
        alert: AlertActionService
    ): Observable<IResponse<null>> {
        return SendSocketService.send$({
            service: { biz: "project", object: "project_staff", functNm: "delete" },
            params: [data.id],
            alertActionService: alert,
            alertSuccess: true,
        });
    }

    static insert$(
        data: {project_id:number, staff_id:number, type:'0'},
        alert: AlertActionService
    ): Observable<IResponse<null>> {
        return SendSocketService.send$({
            service: { biz: "project", object: "project_staff", functNm: "insert" },
            params: [
                data.project_id,
                data.staff_id,
           //     data.type
            ],
            alertActionService: alert,
            alertSuccess: true,
        })
    }

    private static Map_get_list(data: IDataResponse[]): {
        data: IStaffProject[];
        lastId: number;
    } {
        const list = data.map((item) => {
            const d: IStaffProject = {
                staff_project_id: item.o_1,
                id: item.o_2,
                project_id: item.o_3,
                //o_4: create_name
                //o_5: create_time,
                //o_6: update_id
                //o_7: update_time
                code: item.o_8,
                name: item.o_9,
                project_code: item.o_10,
                project_name: item.o_11,
                leader_id:item.o_12
            } as IStaffProject;
            return d;
        });
        return {
            data: list,
            lastId: !list.length ? 0 : list[list.length - 1].id || 0,
        };
    }
}
