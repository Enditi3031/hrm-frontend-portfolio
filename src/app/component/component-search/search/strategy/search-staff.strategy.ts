import { globals } from './../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';
import { Hrm_StaffService, IStaff } from '~/services/api/hrm';

@Injectable({ providedIn: 'root' })
export class StaffSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string, params?:any): Observable<IResponse<IStaff[]>> {
        return Hrm_StaffService.get_list$({ ...(params || {}), lastId: this.globals.lastIdDefault, keySearch: key } ).pipe(take(1))
    }

    formatResult(data: IStaff[]): IDataSearch<IStaff>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}