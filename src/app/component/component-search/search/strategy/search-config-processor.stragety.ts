import { globals } from './../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';
import { Config_ProcessorService } from '~/services/api/config/config-processor/config-processor.service';
import { IProcessor } from '~/services/api/config/config-processor/config-processor.type';

@Injectable({ providedIn: 'root' })
export class ConfigProcessorSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string): Observable<IResponse< IProcessor[]>> {
        return Config_ProcessorService.get_list$({ lastId: this.globals.lastIdDefault, keySearch: key }).pipe(take(1))
    }

    formatResult(data: IProcessor[]): IDataSearch<IProcessor>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}