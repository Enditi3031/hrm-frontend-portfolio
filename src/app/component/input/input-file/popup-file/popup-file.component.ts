import { Component, Input, OnInit, Inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { globals } from "~/common-globals";
import { ComponentDynamicService } from "~/component/component-dynamic";
import { IFile } from "~/services/api";
import { uploadFileService } from "~/services/upload.service";
import { FileUtils } from "~/utils";
import { ImageErrorHandlerUtils } from "~/utils/image-handle/image-err";

@Component({
      selector: "component-popup-file",
      templateUrl: "./popup-file.component.html",
      styleUrls: ["./popup-file.component.scss"],
})
export class PopupFile implements OnInit {
      public label = "attachmentList";
      public key = "";

      public uploadFile = new uploadFileService();

      constructor(
            public global: globals,
            public dialogRef: MatDialogRef<PopupFile>,
            public componentDynamicService: ComponentDynamicService,
            @Inject(MAT_DIALOG_DATA) public data: any
      ) { }

      ngOnInit(): void {
            // data from parent dialog
            console.log("data initialized", this.data);
            this.key = this.data["key"] || "";
            this.label = this.data.label;

            // initialize files from component parent dialog
            const init = {
                  path: this.data.data["path"],
                  data: this.data.data["data"] || [],
                  type: 1,
                  multiple: this.data.data["multiple"] || false,
                  limit: this.data.data["limit"] || 10, // Thêm thuộc tính limit vào đây
                  sizeMax: this.data.data["sizeMax"] || this.uploadFile.sizeMax, //
            };
            this.uploadFile._ini(init);
      }

      // Get extention files example: filename.png => png
      getExtention(file: any): string {
            const fileName = file.name?.split(".");
            if (fileName?.length > 0) {
                  return fileName[fileName.length - 1];
            } else {
                  return "";
            }
      }

      onClose(action: any = false) {
            // action = true if clicked on button comfirm and action = false otherwise
            // return data when action files
            console.log("onClose", this.uploadFile);
            this.dialogRef.close({
                  data: this.uploadFile.data,
                  del: this.uploadFile.del,
                  action: action,
            });
      }


      errorEventLoadImageError(event: any, file: IFile) {
            ImageErrorHandlerUtils.onLoadImageError(event, file);
      }



      clickOpenFile(src: any, localUrl: any, index: number): void {
            if (!this.data.blank) {
                  this.componentDynamicService.seenFile(this.uploadFile.data[index]);
                  return;
            }
            if (!localUrl) {
                  window.open(FileUtils.formatLink(this.uploadFile.data[index]))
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
}
