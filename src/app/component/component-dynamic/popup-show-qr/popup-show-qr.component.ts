import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-popup-show-qr',
  templateUrl: './popup-show-qr.component.html',
  styleUrls: ['./popup-show-qr.component.scss']
})
export class PopupShowQrComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<PopupShowQrComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {code:string, name:string}
  ) { }

  ngOnInit(): void {
  }

  keyClassQRcode = 'qrcode-';

  QRCodeDownload = ( element:HTMLElement) => {
    const checkElement: any = element.querySelector('.' + this.keyClassQRcode + this.data.code + ' img');
    if (checkElement) {
        const url = {
            href: checkElement.src,
            name: (this.data.name?this.data.name+'_':'') +  this.data.code
        }
        const a = document.createElement("a");
        a.setAttribute('href', url.href);
        a.setAttribute('download', url.name);
        a.setAttribute('target', '_blank');
        a.click();
    } else {
    }
}


}
