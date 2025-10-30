import { globals } from './../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';
import { IStage } from '~/services/api/config';
import { Config_StageService } from '~/services/api/config/config_stage.service';

@Injectable({ providedIn: 'root' })
export class StageSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string, params?:any): Observable<IResponse<IStage[]>> {
        return Config_StageService.get_list$({ ...(params || {}), lastId: this.globals.lastIdDefault, keySearch: key } ).pipe(take(1))
    }

    formatResult(data: IStage[]): IDataSearch<IStage>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}