import { globals } from './../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';
import { IProject, Project_ProjectService } from '~/services/api/project';

@Injectable({ providedIn: 'root' })
export class ProjectSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string): Observable<IResponse<IProject[]>> {
        return Project_ProjectService.get_list$({ lastId: this.globals.lastIdDefault, keySearch: key }).pipe(take(1))
    }

    formatResult(data: IProject[]): IDataSearch<IProject>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}