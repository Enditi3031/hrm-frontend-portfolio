import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ContentUtils, NumberUtils, TypeErrFrom } from "~/utils";
import { SendSocketService } from "../../send_socket.service";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { IReportProject, IReportStaffProject } from "./report-project.interface";

@Injectable({ providedIn: 'root' })
export class ReportProjectService {
    constructor() { }
    static report_project$(data: {month:string}, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>,data:IReportProject[],  timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'project', object: 'report', functNm: 'report_project' },
            params: [ data.month],
            alertActionService: alert
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data:this.Map_report_project(value.result.proc_data.rows)
                }
            })
        );
    }  
  
    private static Map_report_project(data: IDataResponse[]): IReportProject[] {
       return data.map((item) => {
           return {
            project_code:item.o_1,
            project_name:item.o_2,
            stage_content:item.o_3,
            leader_name:item.o_4,
            member_1:item.o_5,
            member_2:item.o_6,
            member_3:item.o_7,
            member_4:item.o_8,
            member_5:item.o_9,
            member_6:item.o_10,
            member_7:item.o_11,
           }
        })
    }

    static report_staff_project$(data: {month:string}, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<IDataResponse[]>,data:IReportStaffProject[],  timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'project', object: 'report', functNm: 'report_staff_project' },
            params: [ data.month],
            alertActionService: alert
        }).pipe(
            map((value) => {
                return {
                    ...value,
                    data:this.Map_report_staff_project(value.result.proc_data.rows)
                }
            })
        );
    }  
  
    private static Map_report_staff_project(data: IDataResponse[]): IReportStaffProject[] {
       return data.map((item) => {
           return {
            staff_name:item.o_1,
            project_count:item.o_2,
           }
        })
    }
}