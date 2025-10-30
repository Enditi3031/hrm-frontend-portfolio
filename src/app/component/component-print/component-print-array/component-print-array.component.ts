import { Component, OnInit } from '@angular/core';
import { ComponentPrintComponent } from '../component-print.component';
import { PrintValueStatic } from '~/utils';

@Component({
    selector: 'app-component-print-array',
    templateUrl: './component-print-array.component.html',
    styleUrls: ['./component-print-array.component.scss']
})
export class ComponentPrintArrayComponent extends ComponentPrintComponent implements OnInit {

    override templateForm(): void {

        const element = this.template_element.nativeElement as HTMLElement;
        if (this.isFlex) {
            element.style.display = 'flex';
            element.style.flexWrap = 'wrap';
            element.style.gap = '30px';
        }

        if (!this.data || !this.data.length) {
            this.show(element.innerHTML || '');
            return;
        }



        this.data.forEach((dt: any, index: number) => {
            const div = document.createElement('div');
            div.innerHTML = this.inner;
            if (div.childNodes[0]) {
                if (index > 0) (div.childNodes[0] as HTMLElement).style.paddingTop = '10px';
            }

            const tbody = div.querySelectorAll('[data-table]');

            tbody.forEach((tb: any) => {
                if (!tb.getAttribute('data-table')) return;
                const row_group = !tb.getAttribute('row-group') ? [] : tb.getAttribute('row-group').split('-');

                const tr_find: any = Array.from(tb.childNodes).find((e: any) => { return e.nodeName == 'TR' });

                if (!tr_find) return;

                const data_list = dt[tb.getAttribute('data-table')] || [];

                data_list.forEach((data: any, index: number) => {

                    const element_tr = tr_find.cloneNode(true) as HTMLElement;

                    let element_tr_text = element_tr.innerHTML || '';

                    data = { ...data, index: index + 1 };

                    if (this.getQRcode(data || {})) {
                        data[PrintValueStatic.qr_code_detail] = `
                    <div>
                        ${this.getImageQRcode(data)}
                        <div style="font-size: 10px;">${data[PrintValueStatic.key_qr_code]}</div>
                    </div>
                    `
                    }

                    Object.keys(data || {}).forEach((key) => {

                        element_tr_text = element_tr_text.split(`{{${key}}}`).join(data[key]);

                    });

                    element_tr.innerHTML = element_tr_text;
                    // console.log(row_group);

                    if (data.isFirstGroup && row_group.length) {
                        row_group.forEach((row: string | number) => {
                            const tdToRow = element_tr.querySelector(`td:nth-child(${+row + 1})`);
                            if (tdToRow) {
                                tdToRow.setAttribute('rowspan', (data.amount_group || 1).toString())
                            }
                        })
                    }


                    const td_remove: any[] = [];
                    if (!data.isFirstGroup && row_group.length) {
                        row_group.forEach((row: string | number) => {
                            const tdToRemove = element_tr.querySelector(`td:nth-child(${+row + 1})`);
                            if (tdToRemove) {
                                td_remove.push(tdToRemove)
                            }
                        })
                    }

                    (data.rowspan || []).forEach((item: { index: number, value: number }) => {
                        const tdToRow = element_tr.querySelector(`td:nth-child(${item.index + 1})`);
                        if (tdToRow) {
                            tdToRow.setAttribute('rowspan', item.value.toString())
                        }
                    });
                    (data.tdRemove || []).forEach((indexRemove: number) => {
                        const tdToRemove = element_tr.querySelector(`td:nth-child(${indexRemove + 1})`);
                        if (tdToRemove) {
                            td_remove.push(tdToRemove)

                        }
                    });

                    td_remove.forEach((td) => {
                        td.parentNode?.removeChild(td);
                    })

                    tb.insertBefore(element_tr, tr_find);

                });

                tr_find.remove();
            });

            // const p = document.createElement('p');
            // p.style.width = '100%';
            // p.style.height = '2px';
            // p.style.borderTop = '2px dashed #d2d2d2';
            // p.style.marginTop = '20px';
            // p.style.marginBottom = '20px';
            // if(!this.isFlex) div.appendChild(p);


            this.showArray(div.innerHTML || '', dt);
        });

        //  element.innerHTML = this.inner;










        //    this.e_template.emit(element);
    }

    showArray(temp: string, data: any): void {


        console.log('show nel', data);
        if (this.getQRcode(data || {})) {
            data[PrintValueStatic.qr_code_master] = this.getImageQRcode(data);
        }

        const _key = Object.keys(data || {});


        _key.forEach((k: any) => {
            temp = temp.split(`{{${k}}}`).join(data[k]);
        });

        (this.template_element.nativeElement as HTMLElement).innerHTML = (this.template_element.nativeElement as HTMLElement).innerHTML + temp;

        this.e_template.emit(this.template_element.nativeElement as HTMLElement);

        const contenteditableElements = (this.template_element.nativeElement as HTMLElement).querySelectorAll('[contenteditable]');
        contenteditableElements.forEach((e_c) => {
            (e_c as HTMLElement).classList.add('edit-template-print');
        });
    }

}