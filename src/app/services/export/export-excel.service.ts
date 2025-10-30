import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';
import { TranslateService } from '@ngx-translate/core';
import { ToslugService } from '../toslug.service';

@Injectable({
    providedIn: 'root'
})

export class ExcelService {

    constructor(
        private _translate: TranslateService,
        private toslugService: ToslugService
    ) { }

    config = {
        name: <string>'',
        extraCols: (list: any) => {
            let cols = []
            if (list.length > 0) {
                list = list.filter((res: any) => res.title != '' && res.show == true);
                cols = list.reduce((n: { [x: string]: any; }, o: { [x: string]: any; show: any; field: string; title: string | string[]; subTitle: string | string[]; }, i: string | number) => {
                    if (o.show && o.field != 'action') {
                        o.title = this._translate.instant(o.title);
                        n[i] = o;
                    }
                    return n;
                }, []);
            }
            return cols
        },

        extraData: (list: any[], cols: any[]) => {

            const data = []
            for (let i = 0; i < list.length; i++) {
                const item = list[i];
                const obj: any = {};
                for (let j = 0; j < cols.length; j++) {
                    const col: any = cols[j];
                    let value = typeof item[col.field] == 'string' ? (item[col.field] || '') : item[col.field];
                    if (col['number'] && col['number'] == true) {
                        value = +item[col.field]
                    }
                    if (col.field == 'index') {
                        value = i + 1;
                    }
                    col.wch = Math.max((value || '').toString().length, col.wch || 15)
                    obj[col.title] = value;
                }
                data.push(obj);
            }

            return data
        },


        configName: (value: string) => {
            value = value;
            if (value.length < 31) {
                return value;
            }
            return value.substring(0, 28) + '...';
        },
    }

    public ini(listCols: any = [], data: any[], excelFileName: string) {

        this.config.name = excelFileName;

        const cols = this.config.extraCols(listCols);

        const json = this.config.extraData(data, cols);

        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
        worksheet["!cols"] = cols.map((i: any) => { return { wch: i.wch } });
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, this.config.configName(this.config.name))
        XLSX.writeFile(workbook, this.toslugService._conventLink(this.config.name) + '.xlsx');
    }  
}
