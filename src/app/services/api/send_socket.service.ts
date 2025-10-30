import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';

import { IO } from "~/utils/sendRequest";
import { IOResult, IRequestInfo } from "./param.interface";

@Injectable({ providedIn: 'root' })
export class SendSocketService {
    constructor() { }
    static send$(data: {
        service: { biz: string, object: string, functNm: string },
        params: any[],
        alertActionService?: AlertActionService,
        alertSuccess?: boolean;
        timeOut?: number;
    }): Observable<{ requestInfo: IRequestInfo, result: IOResult<any>, timeout?: boolean }> {
        return new Observable((ob) => {
            IO.sendRequest(
                data.service,
                data.params,
                (requestInfo: IRequestInfo, result: IOResult<any>) => {
                    this.alert({
                        result: result,
                        alertActionService: data.alertActionService,
                        alertSuccess: data.alertSuccess
                    });

                    if (result.proc_status == '1') {
                        ob.next({ requestInfo, result });
                        return;
                    }
                    ob.error({ requestInfo, result });
                },
                true,
                (requestInfo: IRequestInfo) => {
                    if (data.alertActionService) data.alertActionService.errorTimeout();
                    ob.error({ requestInfo, result: {}, timeout: true });
                },
                data.timeOut || 30000
            );
        })
    }

    static alert(alert: {
        result: IOResult<any>,
        alertActionService?: AlertActionService,
        alertSuccess?: boolean;
    }): void {
        if (!alert.alertActionService) return;
        if (alert.result.proc_status == '1' && alert.alertSuccess) {
            alert.alertActionService.success(alert.result.proc_message);
            return;
        }
        if (alert.result.proc_status != '1') alert.alertActionService.error(alert.result.proc_message);
    }
}
