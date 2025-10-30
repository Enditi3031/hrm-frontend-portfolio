import { Observable } from "rxjs";
import { IResponse } from "~/services/api";

export interface IDataSearch<T> {
    value: any;
    code: string;
    name: string;
    item: T;
}

export interface SearchStrategy {
    search(query: string, param?:any): Observable<IResponse<any>>;
    formatResult(data: any[]): IDataSearch<any>[]; // Chuẩn hóa dữ liệu hiển thị
}

export type TypeSearch = 
"customer" 
| 'project' 
| 'config-processor' 
| 'staff'
| 'stage'
| 'step'
| 'department'