import { ComponentDynamicService } from '~/component/component-dynamic/component-dynamic.service';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TemplateRef,
  ViewChild,
  OnChanges,
  SimpleChanges,
} from "@angular/core";
import { Observable, Subscription, timer } from "rxjs";
import { CurrencyCode } from "~/utils";
import { PrintValueStatic } from "~/utils";
import { Lang } from "../component-select/select-language/select-language.enum";
import { ITemplatePrint } from "~/services/api/config";
import { FormControl } from "@angular/forms";
import { IFile } from "~/services/api";
import { globals } from "~/common-globals";
import { DateUtils, FileUtils, NumberUtils } from "~/utils";
import { TranslateService } from "@ngx-translate/core";
import { take } from 'rxjs/operators';
@Component({
  selector: "app-component-print",
  templateUrl: "./component-print.component.html",
  styleUrls: ["./component-print.component.scss"],
})
export class ComponentPrintComponent implements OnInit, OnChanges {

  constructor(
    private globals: globals,
    private translate: TranslateService,
    private componentDynamicService: ComponentDynamicService
  ) {

  }

  @Input() no = "";
  @Input() title = "printQuotation";
  @ViewChild("template_element", { static: true }) template_element: ElementRef;
  @ViewChild("template_element_quotation", { static: true }) template_element_quotation: ElementRef;
  @Input() inner = "";
  @Input() typeCode = "qr";
  @Input() data: any = null;
  @Input() currencyCode = CurrencyCode.vnd;

  @Input() event_print$ = new Observable();
  @Input() event_send_mail$ = new Observable();
  @Input() template_btn: TemplateRef<any>;

  @Input() templateBottomHeader: any; // Định nghĩa thuộc tính templateFromParent
  @Input() selectTemplate: any; // Định nghĩa thuộc tính templateFromParent
  @Output() e_template = new EventEmitter();
  @Output() e_template_inner = new EventEmitter();
  @Output() e_template_send_mail = new EventEmitter();
  @Output() e_close = new EventEmitter();
  @Input() codePrint = "";
  @Input() type: "dialog" | "card" = "dialog";
  @Input() widthQR = 50;
  @Input() widthQRArray = 60;
  @Input() isArrayTemplate = false;
  @Input() isFlex = false;
  @Input() class = 'border-printed-form';
  @Input() isPaddingArray = true;

  @Input() print: boolean = true;

  private subs = new Subscription();

  isShowPrintOtherQuotation = false;

  language = "vi";

  list_file: IFile[] = [];

  list_qr: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["data"] && this.template_element) {
      (this.template_element.nativeElement as HTMLElement).innerHTML = "";
      this.templateForm();
    }
  }

  ngOnInit() {
    this.subs.add(
      this.event_send_mail$.subscribe(() => {
        if (!this.template_element) return;
        const element = this.template_element.nativeElement as HTMLElement;
        const e_clone = element.cloneNode(true);
        const inner = element.innerHTML.split("edit-template-print").join("");
        (e_clone as HTMLElement).innerHTML = inner;

        this.e_template_inner.emit(inner || "");
        this.e_template.emit(e_clone as HTMLElement);
        this.e_template_send_mail.emit(inner || "");
      })
    );
  }

  detectPrint(): void {
    if (!this.template_element) return;
    const element = this.template_element.nativeElement as HTMLElement;
    const e_clone = element.cloneNode(true);

    const inner = element.innerHTML.split("edit-template-print").join("");
    let e_clone_quotation: any;
    if (this.isShowPrintOtherQuotation) {

      const element_check_price: any = document.querySelector('.check-box-price-quotation');
      if (element_check_price) {
        element_check_price['style'].display = 'none';
      }

      const element_quotation = this.template_element_quotation.nativeElement as HTMLElement;
      e_clone_quotation = element_quotation.cloneNode(true);


    }

    (e_clone as HTMLElement).innerHTML = inner + (!e_clone_quotation ? '' : (e_clone_quotation as HTMLElement).innerHTML);


    // const printContents = element.innerHTML;
    const printContents = inner + (!e_clone_quotation ? '' : (e_clone_quotation as HTMLElement).innerHTML);
    this.e_template.emit(e_clone as HTMLElement);
    this.e_template_inner.emit(printContents);
    const popupWin = window.open("", "_blank");
    if (!popupWin) return;
    popupWin.document.open();
    popupWin.document.write(`
        <html>
        <head>
            <meta name="google" content="notranslate">
            <meta charset="utf-8">
            <title>${(this.translate.instant(this.title) || 'ERP_NAKANO') + '_' + (this.no || DateUtils.getCurrentTimeFormat('YYYYMMDDHHMMSS'))}</title>
            <link rel="preconnect" href="https://fonts.gstatic.com">
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
        </head>
        <body  onload="window.print(); window.close();">${printContents}</body>
        </html>
        `);
    popupWin.document.close();
  }

  keyIdQRcode = "print-qrcode-";

  keyObjectQRcode = "qr_code";

  template: Partial<ITemplatePrint> = {};

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  lang = new FormControl(Lang.vi);

  changeLang(lang: Lang): void {
    this.detectRender();
  }

  changeTemplatePrint(item: ITemplatePrint): void {
    this.template = item;
    this.detectRender();
  }

  detectRender(): void {
    this.isShowPrintOtherQuotation = false;
    switch (this.lang.value) {
      case Lang.vi: this.inner = this.template.detail_vi || ''; break;
      case Lang.en: this.inner = this.template.detail_en || ''; break;
      case Lang.jp: this.inner = this.template.detail_jp || ''; break;
    }


    if (!this.template_element) return;
    (this.template_element.nativeElement as HTMLElement).innerHTML = "";
    this.templateForm();
  }

  renderIdQrcode = (item: any) => {
    return this.keyIdQRcode + item[PrintValueStatic.key_qr_code];
  };

  getQRcode = (item: any) => {

    return item[PrintValueStatic.key_qr_code];
  };

  getImageQRcode = (item: any) => {
    const src = document.querySelector(`#${this.renderIdQrcode(item)} img`);
    if (!src) return "";

    return `<img style="width: ${this.widthQR}px;" src='${src.getAttribute(
      "src"
    )}' />`;
  };

  getImageQRcodeArray = (item: any) => {

    const src = document.querySelector(`#${this.renderIdQrcode(item)}_array img`);


    if (!src) return "";

    return `<img style="width: ${this.widthQRArray}px;" src='${src.getAttribute(
      "src"
    )}' />`;
  };

  templateForm(): void {
    this.list_file = [];

    if (!this.template_element) return;
    const element = this.template_element.nativeElement as HTMLElement;

    element.innerHTML = this.inner;

    if (!this.data) {
      this.show(element.innerHTML || "");
      return;
    }

    const tbody = element.querySelectorAll("[data-table]");

    tbody.forEach((tb: any) => {
      if (!tb.getAttribute("data-table")) return;
      const row_group = !tb.getAttribute("row-group")
        ? []
        : tb.getAttribute("row-group").split("-");

      const tr_find: any = Array.from(tb.childNodes).find((e: any) => {
        return e.nodeName == "TR";
      });

      if (!tr_find) return;

      if (!this.data) return;

      const data_list = this.data[tb.getAttribute("data-table")] || [];
      data_list.forEach((data: any, index: number) => {
        const element_tr = tr_find.cloneNode(true) as HTMLElement;

        let element_tr_text = element_tr.innerHTML || "";

        data = { ...data, index: index + 1 };

        if (this.getQRcode(data || {})) {
          data[PrintValueStatic.qr_code_detail] = `
                    <div>
                        ${this.getImageQRcode(data)}
                    </div>
                    `;
        }

        Object.keys(data || {}).forEach((key) => {


          element_tr_text = element_tr_text.split(`text(${key})`).join(data[key] || '');

          element_tr_text = element_tr_text.split(`quantity(${key})`).join(NumberUtils.formatQuantity(data[key]));
          element_tr_text = element_tr_text.split(`quantity(${key},-)`).join(!data[key] ? '-' : NumberUtils.formatQuantity(data[key]));
          element_tr_text = element_tr_text.split(`date(${key})`).join(DateUtils.formatDate({ date: data[key] }));
          element_tr_text = element_tr_text.split(`day(${key})`).join(DateUtils.formatDate({ date: data[key], formatOut: 'DD' }));
          element_tr_text = element_tr_text.split(`month(${key})`).join(DateUtils.formatDate({ date: data[key], formatOut: 'MM' }));
          element_tr_text = element_tr_text.split(`year(${key})`).join(DateUtils.formatDate({ date: data[key], formatOut: 'YYYY' }));

          if (element_tr_text.includes(`qr(${key})`)) {
            if (!this.list_qr.includes(data[key])) this.list_qr.push(data[key]);
            element_tr_text = element_tr_text.split(`qr(${key})`).join(`qrCode(${data[key]})`);
          }


          element_tr_text = element_tr_text.split(`money(${key})`).join(NumberUtils.formatPrice({
            price: data[key],
            code: data.currency_code || data.currencyCode
          }));
          element_tr_text = element_tr_text.split(`money_text(${key})`).join(NumberUtils.convertMoneyToWords(data[key], data.currency_code || data.currencyCode));
          element_tr_text = element_tr_text.split(`money(${key},-)`).join(!data[key] ? '-' : NumberUtils.formatPrice({
            price: data[key],
            code: data.currency_code || data.currencyCode
          }));

          if (element_tr_text.includes(`file(${key})`)) this.list_file.push(data[key] || {});
          if (element_tr_text.includes(`files(${key})`)) this.list_file = [...this.list_file, ...(data[key] || [])];

          element_tr_text = element_tr_text.split(`file(${key})`).join(`<a style="cursor: pointer" file_link="${data[key]?.path || ''}-${data[key]?.file_path || ''}-${data[key]?.id || 0}">${data[key]?.name || ''}</a>`);
         if (element_tr_text.includes(`files(${key})`))   element_tr_text = element_tr_text.split(`files(${key})`).join(
            (data[key] || []).reduce((r, f) => {
              return r += `<div>+ <a style="cursor: pointer" file_link="${f.path || ''}-${f.file_path || ''}-${f.id || 0}">${f.name || ''}</a></div>`
            }, '')
          );

        });

        element_tr.innerHTML = element_tr_text;

        if (data.isFirstGroup && row_group.length) {
          row_group.forEach((row: any) => {


            const tdToRow = element_tr.querySelector(
              `td:nth-child(${+row + 1})`
            );
            if (tdToRow) {
              tdToRow.setAttribute(
                "rowspan",
                (data.amount_group || 1).toString()
              );
            }
          });
        }

        const td_remove: any[] = [];
        if (!data.isFirstGroup && row_group.length) {
          row_group.forEach((row: any) => {
            const tdToRemove = element_tr.querySelector(
              `td:nth-child(${+row + 1})`
            );
            if (tdToRemove) {
              td_remove.push(tdToRemove);
            }
          });
        }

        (data.rowspan || []).forEach(
          (item: { index: number; value: number }) => {
            const tdToRow = element_tr.querySelector(
              `td:nth-child(${item.index + 1})`
            );
            if (tdToRow) {
              tdToRow.setAttribute("rowspan", item.value.toString());
            }
          }
        );
        (data.tdRemove || []).forEach((indexRemove: number) => {
          const tdToRemove = element_tr.querySelector(
            `td:nth-child(${indexRemove + 1})`
          );
          if (tdToRemove) {
            td_remove.push(tdToRemove);
          }
        });

        td_remove.forEach((td) => {
          td.parentNode?.removeChild(td);
        });

        tb.insertBefore(element_tr, tr_find);
      });

      tr_find.remove();
    });

    const div_array_item: any = element.querySelectorAll("[div-data-array]");
    const array_item: any = element.querySelectorAll("[data-array]");

    if (div_array_item[0] && array_item[0] && array_item[0].getAttribute("data-array")) {
      const div_array = document.createElement('div');
      const dt_array = this.data[array_item[0].getAttribute("data-array")] || [];

      dt_array.forEach((data: any, index: number) => {
        const element_detail_array = !data.isImportMaterial ? array_item[0].cloneNode(true) as HTMLElement : array_item[1].cloneNode(true) as HTMLElement;

        let element_detail_array_text = element_detail_array.innerHTML || "";

        data = { ...data, index: index + 1 };

        if (this.getQRcode(data || {})) {
          data[PrintValueStatic.qr_code_detail] = `
                    <div>
                        ${this.getImageQRcodeArray(data)}
                    </div>
                    `;
        }


        Object.keys(data || []).forEach((key) => {
          element_detail_array_text = element_detail_array_text.split(`text(${key})`).join(data[key]);
          element_detail_array_text = element_detail_array_text.split(`quantity(${key})`).join(NumberUtils.formatQuantity(data[key]));
          element_detail_array_text = element_detail_array_text.split(`quantity(${key},-)`).join(!data[key] ? '-' : NumberUtils.formatQuantity(data[key]));
          element_detail_array_text = element_detail_array_text.split(`date(${key})`).join(DateUtils.formatDate({ date: data[key] }));
          element_detail_array_text = element_detail_array_text.split(`day(${key})`).join(DateUtils.formatDate({ date: data[key], formatOut: 'DD' }));
          element_detail_array_text = element_detail_array_text.split(`month(${key})`).join(DateUtils.formatDate({ date: data[key], formatOut: 'MM' }));
          element_detail_array_text = element_detail_array_text.split(`year(${key})`).join(DateUtils.formatDate({ date: data[key], formatOut: 'YYYY' }));
          if (element_detail_array_text.includes(`qr(${key})`)) {
            if (!this.list_qr.includes(data[key])) this.list_qr.push(data[key]);
            element_detail_array_text = element_detail_array_text.split(`qr(${key})`).join(`qrCode(${data[key]})`);
          }
        });

        element_detail_array.innerHTML = element_detail_array_text;
        console.log('fffffff', this.isPaddingArray);
        
        if (this.isPaddingArray) {
          element_detail_array.style.padding = '10px';
          element_detail_array.style.border = '1px dashed #000';
        } else if (index > 0) {
          element_detail_array.style.paddingTop = '10px';
        }


        div_array.appendChild(element_detail_array)
      });

      div_array_item[0].innerHTML = div_array.innerHTML;

    }

    this.show(element.innerHTML || "");

    this.e_template.emit(element);

  }

  show(temp: string): void {
    const _key = Object.keys(this.data || {});



    _key.forEach((k: any) => {
      temp = temp.split(`quantity(${k})`).join(NumberUtils.formatQuantity(this.data[k]));
      temp = temp.split(`quantity(${k},-)`).join(!this.data[k] ? '-' : NumberUtils.formatQuantity(this.data[k]));
      temp = temp.split(`date(${k})`).join(DateUtils.formatDate({ date: this.data[k] }));
      temp = temp.split(`day(${k})`).join(DateUtils.formatDate({ date: this.data[k], formatOut: 'DD' }));
      temp = temp.split(`month(${k})`).join(DateUtils.formatDate({ date: this.data[k], formatOut: 'MM' }));
      temp = temp.split(`year(${k})`).join(DateUtils.formatDate({ date: this.data[k], formatOut: 'YYYY' }));

      temp = temp.split(`money(${k})`).join(NumberUtils.formatPrice({
        price: this.data[k],
        code: this.data.currency_code || this.data.currencyCode
      }));
      temp = temp.split(`money_text(${k})`).join(NumberUtils.convertMoneyToWords(this.data[k], this.data.currency_code || this.data.currencyCode));
      temp = temp.split(`money(${k},-)`).join(!this.data[k] ? '-' : NumberUtils.formatPrice({
        price: this.data[k],
        code: this.data.currency_code || this.data.currencyCode
      }));

      temp = temp.split(`text(${k})`).join(this.data[k]);

      if (temp.includes(`file(${k})`)) this.list_file.push(this.data[k] || {});
      temp = temp.split(`file(${k})`).join(`<a style="cursor: pointer" file_link="${this.data[k]?.path || ''}-${this.data[k]?.file_path || ''}-${this.data[k]?.id || 0}">${this.data[k]?.name || ''}</a>`);

      if (temp.includes(`qr(${k})`)) {
        if (!this.list_qr.includes(this.data[k])) this.list_qr.push(this.data[k]);
        temp = temp.split(`qr(${k})`).join(`qrCode(${this.data[k]})`);
      }
    });


    // if (temp.includes('{{bao_gia_khac}}')) {
    //   temp = temp.replace('{{bao_gia_khac}}', '')
    //   this.isShowPrintOtherQuotation = true;
    // }

    timer(300).pipe(take(1)).subscribe(() => {
      temp = this.detectImageQr(temp);
      (this.template_element.nativeElement as HTMLElement).innerHTML = temp;

      this.e_template.emit(this.template_element.nativeElement as HTMLElement);

      const contenteditableElements = (
        this.template_element.nativeElement as HTMLElement
      ).querySelectorAll("[contenteditable]");
      contenteditableElements.forEach((e_c) => {
        (e_c as HTMLElement).classList.add("edit-template-print");
      });

      this.list_file.forEach((item) => {
        const fileLink = (
          this.template_element.nativeElement as HTMLElement
        ).querySelectorAll(`[file_link]`);
        fileLink.forEach((e_c) => {
          const element = e_c as HTMLElement;
          const file = this.list_file.find((f) => { return `${f.path || ''}-${f.file_path || ''}-${f.id || 0}` == element.getAttribute('file_link') });
          if (file) element.addEventListener('click', () => {
            this.componentDynamicService.seenFile(file);
          });
        });
      })
    })

  }


  getImageQrCode = (value: string) => {
    const src = document.querySelector(`#print_qr_${value} img`);
    if (!src) return "";

    return `<img style="width: ${this.widthQR}px;" src='${src.getAttribute(
      "src"
    )}' />`;
  };

  detectImageQr = (temp: string) => {
    this.list_qr.forEach((qr) => {
      if (temp.includes(`qrCode(${qr})`)) temp = temp.split(`qrCode(${qr})`).join(this.getImageQrCode(qr));
    })


    return temp
  };

  trackByFn(index: number, item: any): number {
    return item;
  }
}
