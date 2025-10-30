import { globals } from './../../../../common-globals';
import { Injectable } from '@angular/core';
import { IDataSearch, SearchStrategy } from '../search.types';
import { Observable } from 'rxjs';
import { Config_ConfigCustomerService, ICustomer } from '~/services/api/config';
import { take } from 'rxjs/operators';
import { IResponse } from '~/services/api';

@Injectable({ providedIn: 'root' })
export class CustomerSearchStrategy implements SearchStrategy {
    constructor(private globals: globals) { }

    search(key: string): Observable<IResponse<ICustomer[]>> {
        return Config_ConfigCustomerService.get_list$({ lastId: this.globals.lastIdDefault, keySearch: key }).pipe(take(1))
    }

    formatResult(data: ICustomer[]): IDataSearch<ICustomer>[] {
        return data.map(u => ({
            value: u.id,
            code: u.code,
            name: u.name,
            item: u
        }));
    }
}