import { ComponentDynamicService } from '~/component/component-dynamic/component-dynamic.service';
import { Component, Input, OnInit, ChangeDetectorRef, OnChanges, SimpleChanges } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { globals } from "~/common-globals";
import { uploadFileService } from "~/services/upload.service";
import { PopupFile } from "./popup-file/popup-file.component";
import { take } from "rxjs/operators";
import { FileUtils } from '~/utils';
import { interval } from 'rxjs';

@Component({
  selector: "component-input-file",
  templateUrl: "./input-file.component.html",
})
export class InputFileComponent implements OnInit, OnChanges {
  
  constructor(
    public global: globals,
    public dialog: MatDialog,
    public cdr: ChangeDetectorRef,
    public componentDynamicService:ComponentDynamicService
  ) {}

  @Input("input") object = new uploadFileService();
  @Input() label = "uploadFile";
  @Input() view = false;
  @Input() disabled  = false;
  @Input() blank  = false;
  @Input() limit= 10;

  ngOnChanges(changes: SimpleChanges): void {
    
  }

  ngOnInit(): void {

  }

  clickOpenFile(src:any, localUrl:any): void{
    if( !this.blank){
      this.componentDynamicService.seenFile(this.object.data[0]);
      return;
    }

    if( !localUrl){
      window.open(FileUtils.formatLink(this.object.data[0]))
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

  onSubmit(item: any, type: any) {
    this.cdr.detach();
    const dialogRef = this.dialog.open(PopupFile, {
      disableClose: true,
      width: "450px",
      data: { data: item, view: this.view, label: this.label, limit:this.limit },
    });
    dialogRef.afterClosed().pipe(take(1)).subscribe((result) => {

      this.cdr.reattach();
      // Get data from dialog children and update the component accordingly if action is confirmed
   
      if (result.action == true) {
        const data = result.data;
        const del = result.del;
        this.object.data = data;
        this.object.del = del;
      }
    });
  }

  clickDelete(): void{
    if(this.disabled) return;
    this.object._del(0);
  }
}
