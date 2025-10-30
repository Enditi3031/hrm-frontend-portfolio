
import { Component, EventEmitter, OnInit, Output, Input, HostListener, ElementRef, ViewChild } from "@angular/core";
import { Router } from "@angular/router";
import { globals } from "~/common-globals";
import { animate, style, transition, trigger } from '@angular/animations';
import { MatDialog } from "@angular/material/dialog";
import { uploadFileService } from "~/services/upload.service";
import { IFile } from '~/services/api';
import { FileUtils } from '~/utils';
import { ImageErrorHandlerUtils } from "~/utils/image-handle/image-err";
import { HttpClient } from "@angular/common/http";

@Component({
  selector: 'app-seen-file',
  templateUrl: './seen-file.component.html',
  styleUrls: ['./seen-file.component.scss'],
  animations: [
    trigger('notify', [
      transition('void => *', [
        style({ transform: 'translateX(100%)', opacity: '0' }),
        animate(200, style({ transform: 'translateX(0%)', opacity: '1' })),
      ])
    ])
  ]
})
export class SeenFileComponent implements OnInit {

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    public http:HttpClient
  ) { }
  loading = true;

  sendParams: any = {};

  @Output() e_close = new EventEmitter<boolean>();

  @Input() file:IFile;

  @ViewChild('file_element') file_element:ElementRef;
  
  files: any = new uploadFileService();

  extensionShow: string[] = ['pdf', 'jpg', 'png', 'jpeg', 'gif' ,'svg', 'webp'];

  ngOnInit(): void {
    console.log(this.file);
    
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      if(!this.file ) return;
      if(!this.extensionShow.includes(this.file.extension)) return;
      //console.log('nek', this.file);
      
      const element = this.file_element.nativeElement as HTMLElement;
      const iframe = document.createElement('iframe');
      iframe.src = this.file.localUrl? this.file.localUrl:FileUtils.formatLink(this.file);
      iframe.width ='100%';
      iframe.height ='100%';
      element.appendChild(iframe);


      iframe.addEventListener('error', () => {
        element.removeChild(iframe);
      });

    },200)
  }

  ngOnDestroy(): void {
  }



  clickOpenFile( localUrl:string): void{
    if(!localUrl){
      window.open(FileUtils.formatLink(this.file));
      return;
    }
    const popupWin = window.open('', '_blank');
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
    <body >
    <iframe src="${localUrl}" height="100%" width="100%"></iframe>
    </body>
    </html>
    `);
    popupWin.document.close();
  }


  downloadFile() {
    this.http.get(FileUtils.formatLink(this.file), { responseType: 'blob' }).subscribe((blob) => {
      const link = document.createElement('a');
      const urlBlob = window.URL.createObjectURL(blob);
      link.href = urlBlob;
      link.download = this.file.name || 'downloaded_file'; // Tên file khi tải xuống
      link.click();
      window.URL.revokeObjectURL(urlBlob);
    }, error => {
      console.error('Download error:', error);
    });
  }

    errorEventLoadImageError(event: any, file: IFile) {
      console.log('errr');
      
      ImageErrorHandlerUtils.onLoadImageError(event, file);
  }

}