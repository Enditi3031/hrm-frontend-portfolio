import { Component, OnInit, Input, OnChanges, SimpleChanges, ViewChild, ElementRef } from '@angular/core';
import { NumberUtils } from '~/utils';

@Component({
  selector: 'app-print-quotation',
  templateUrl: './print-quotation.component.html',
  styleUrls: ['./print-quotation.component.scss']
})
export class PrintQuotationComponent implements OnInit, OnChanges {

  constructor() { }

  @Input() data:any = {};
  @ViewChild("template_element", { static: true }) template_element: ElementRef;
  
  ngOnChanges(changes: SimpleChanges): void {
    console.log('change', this.data);
    
  }

  lengthPrice(data:any):number{
    return (data).filter((item:any)=>{return item.show}).length;
  }


  ngOnInit(): void {
  }

  findCost(name:string, list:any[]):string{
    const cost = list.find(item=>{return item.name==name});
    if(!cost) return '0';
    return NumberUtils.formatPrice({
      price:cost.price || 0,
      code:this.data.currencyCode
    })


  }

  clickCheck(cost:any): void{
    console.log(cost);
    
  }


  detectPrint(): void {
    console.log('pasds');
    
    if (!this.template_element) return;
    const element = this.template_element.nativeElement as HTMLElement;
    const e_clone = element.cloneNode(true);
    const inner = element.innerHTML.split("edit-template-print").join("");
    (e_clone as HTMLElement).innerHTML = inner;

    // const printContents = element.innerHTML;
    const printContents = inner;
    const popupWin = window.open("", "_blank");
    if (!popupWin) return;
    popupWin.document.open();
    popupWin.document.write(`
        <html>
        <head>
            <meta name="google" content="notranslate">
            <meta charset="utf-8">
            <title>ERP</title>
            <link rel="preconnect" href="https://fonts.gstatic.com">
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&display=swap" rel="stylesheet">
            <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
        </head>
        <body onload="window.print(); window.close();">${printContents}</body>
        </html>
        `);
    popupWin.document.close();
  }

}
