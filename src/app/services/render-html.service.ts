import { Injectable } from '@angular/core';
@Injectable({
    providedIn: 'root'
})
export class renderHtmlService {
    public template = '';
    public dataObjects: any = {};
    constructor() { }
    public init(dataObjects: any, template: string) {
        if (Object.keys(dataObjects).length > 0) {
            this.onExtraObjects(dataObjects);
        }
        this.template = template || '';
    }
    private onExtraObjects(obj: any) {
        const date = new Date();
        obj['day'] = date.getDate();
        obj['day'] = (obj['day'] < 10 ? '0' + obj['day'] : obj['day']);
        obj['month'] = date.getMonth() + 1;
        obj['month'] = (obj['month'] < 10 ? '0' + obj['month'] : obj['month']);
        obj['year'] = date.getFullYear();
        // obj['logo'] = '<img width="115" src="' + this.IO.logo + '"/ >';
        // obj['account_login'] = this.IO.USERS.info.get().name;
        // obj['account_name'] = this.IO.USERS.info.get().name || '';
        // obj['account_phone'] = this.IO.USERS.info.get().phone || '';
        // obj['account_email'] = this.IO.USERS.info.get().email || '';
        this.dataObjects = obj;
    }

    private onReplaceObjects() {
        const template = this.template;
        let keysReplace: any = template.match(/(?!\{\{})(\w+)(?=\}\})/g);
        const dataObjects: any = this.dataObjects;
        if (keysReplace) {
            keysReplace = keysReplace.reduce((n: { [x: string]: string; }, o: string, i: string | number) => { n[i] = '{{' + o + '}}'; return n }, []);
            const regexp = new RegExp(keysReplace.join('|'), "gi");
            return template.replace(regexp, function (value) {
                let key: any = value.match(/(?!\{\{})(\w+)(?=\}\})/g);
                key = (key) ? key[0] : '';
                const result = dataObjects[key];
                return typeof result === 'undefined' ? '' : (result == null ? '' : result);
            })
        }

        return template || '';
    }

    public onRender(page = -1) {
        let dataTable: any = ''
        dataTable = document.querySelector('[data-table]');
        if (page > -1) {
            dataTable = document.getElementById('page__' + page);
        }
        if (dataTable) {
            this.dataObjects['data_table'] = dataTable.innerHTML;
        }
        const dataTableCost = document.querySelector('[data-table-cost]');
        if (dataTableCost) {
            this.dataObjects['data_table_cost'] = dataTableCost.innerHTML;
        }
        this.template = this.onReplaceObjects();
    }

    public onPrint(selector = 'template-print') {
        const el: any = document.querySelector("[" + selector + "]");
        const parent: any = document.querySelector("[print-content]");
        if (el && parent) {
            parent.innerHTML = el.innerHTML;
            window.print();
        } else {
            console.log('Không tìm thấy template')
        }
    }
}
