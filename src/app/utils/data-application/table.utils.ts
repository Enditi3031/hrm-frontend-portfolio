import * as moment from "moment";

export class  TableUtils {

    static setCol(data:{key:string, col_field:string[]}): void {
        localStorage.setItem(data.key, JSON.stringify(data.col_field))
    }

    static getCol(key: string): string[] {
        const data =  localStorage.getItem(key);
        if(!data || !JSON.parse(data)) return []
        return JSON.parse(data)
    }

    static setParam(data:{key:string, data:any}): void {
        localStorage.setItem(data.key+'_param', JSON.stringify({
            ...data.data,
            date_storage:moment().format('YYYYMMDD')
        }))
    }

    static getParam(key: string): any {
        const data =  localStorage.getItem(key+'_param');
        if(!data || !JSON.parse(data)) return {}
        return {
            ...JSON.parse(data),
            last_id:null,
            lastId:null,
            lastID:null,
            keySearch:'',
            key_search:'',
            code:'',
            name:''
        }
    }




}
