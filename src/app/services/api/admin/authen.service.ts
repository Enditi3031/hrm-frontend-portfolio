
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { SendSocketService } from "../send_socket.service";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IPermissions, IUserApplication } from "./admin.interface";
import { IDataResponse, IOResult, IRequestInfo } from "../param.interface";

@Injectable({ providedIn: 'root' })
export class Admin_AuthenService {

    constructor() { }

    static logout$(data: { id: number }, alert?: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'authen', functNm: 'logout' },
            params: [data.id],
            alertActionService: alert
        })
    }


    static login$(data: { account: string, password: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: { user: IUserApplication, screen: IPermissions[] }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'authen', functNm: 'login' },
            params: [
                data.account.trim(),
                data.password.trim()
            ],
            alertActionService: alert,
            alertSuccess: true
        }).pipe(
            map((value) => {

                return {
                    ...value,
                    data: this.Map_login(value.result.proc_data.rows[0])
                }
            })
        );
    }


    static get_by_email$(data: { account: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'authen', functNm: 'get_by_email' },
            params: [
                data.account.trim()
            ],
            alertActionService: alert,
            alertSuccess: true
        })
    }

    static check_otp$(data: { account: string, otp: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, data: { id: number }, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'authen', functNm: 'check_otp' },
            params: [
                data.account.trim(),
                data.otp.trim()
            ],
            alertActionService: alert,
            alertSuccess: true
        }).pipe(map((value) => {
            return {
                ...value,
                data: { id: value.result.proc_data.rows[0].o_1 || 0 }
            }
        }))
    }

    static reset_password$(data: { id: number; password: string }, alert: AlertActionService): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return SendSocketService.send$({
            service: { biz: 'admin', object: 'authen', functNm: 'reset_password' },
            params: [
                data.id,
                data.password.trim()
            ],
            alertActionService: alert,
            alertSuccess: true
        })
    }



    private static Map_login(data: any): { user: IUserApplication, screen: IPermissions[] } {
        const account: IDataResponse = data.o_1 || {};
        const user: IUserApplication = {
            user_id: account.o_1 || 0,
            name: account.o_2 || '',
            user_nm: account.o_3 || '',
            // passs: account.o_4 || 0,
            block: account.o_5 || '0',
            token: account.o_6 || '',
            employee_id: account.o_7 || 0,
            employee_code: account.o_8 || '',
            employee_name: account.o_9 || '',
            email: account.o_10 || '',
            phone: account.o_11 || '',
        }
        const p: IPermissions[] = data.o_2 || [];
        return { user: user, screen: p || [] };
    }
}

