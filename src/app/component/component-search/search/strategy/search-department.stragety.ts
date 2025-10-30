import { globals } from '../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';
import { IDepartment } from '~/services/api/hrm';
import { Hrm_DepartmentService } from '~/services/api/hrm/department.service';

@Injectable({ providedIn: 'root' })
export class DepartmentSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string): Observable<IResponse<IDepartment[]>> {
        return Hrm_DepartmentService.get_list$({ lastId: this.globals.lastIdDefault, keySearch: key,start_date:"",end_date:"" }).pipe(take(1))
    }

    formatResult(data: IDepartment[]): IDataSearch<IDepartment>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}