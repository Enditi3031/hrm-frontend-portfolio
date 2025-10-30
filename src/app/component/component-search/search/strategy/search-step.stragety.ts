import { globals } from '../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';
import { IStepProcess } from '~/services/api/config/config-process-step/config-processor.type';
import { Config_ProcessStepService } from '~/services/api/config/config-process-step/config-processor.service';

@Injectable({ providedIn: 'root' })
export class StepProcessSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string, param:any): Observable<IResponse< IStepProcess[]>> {
        return Config_ProcessStepService.get_list$({
            ...(param || {}),
            lastId: this.globals.lastIdDefault,
            keySearch: key }).pipe(take(1))
    }

    formatResult(data: IStepProcess[]): IDataSearch<IStepProcess>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}