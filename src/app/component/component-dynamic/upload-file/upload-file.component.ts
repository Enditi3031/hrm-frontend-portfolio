import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { Subject, Subscription, timer } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IFile } from "~/services/api";
import { Config_ConfigFileService, IParamInsertFile } from "~/services/api/config";

@Component({
  selector: 'app-upload-file',
  templateUrl: './upload-file.component.html',
  styleUrls: ['./upload-file.component.scss']
})
export class UploadFileComponent implements OnInit, OnDestroy {

  constructor(
    private globals: globals,
    private alertActionService: AlertActionService
  ) { }

  private subs = new Subscription();

  @Output() e_close = new EventEmitter<boolean>();
  @Input() file: any;
  @Input() pk_id: number = 0;
  @Input() list_pk_id: number[] = [];

  @Input() product_id: number = 0;
  @Input() objectId: number = 0;
  
  @Input() onlyOne:boolean = true;
  list_success: IFileLocal[] = [];
  list_waiting: IFileLocal[] = [];

  item_upload: IFileLocal | null = null;

  $upload = new Subject<IFileLocal>();
  upload$ = this.$upload.asObservable();


  remove_success: number = 0;
  list_file_remove: number[] = [];

  list_insert_old: IFile[] = [];
  insert_old_success: number = 0;

  ngOnInit(): void {

    this.subs.add(
      this.upload$.subscribe((item) => {
        this.item_upload = item;

        this.uploadFile(item);
      })
    )

    this.detectData();

  }

  detectCloseTrue(): boolean {
    return !this.list_waiting.length && !this.list_file_remove[this.remove_success] && !this.list_insert_old[this.insert_old_success]
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  uploadFile(file: IFileLocal): void {
    
    this.globals
      .postUpload(file, this.file.path)
      .pipe(take(1))
      .subscribe((resp: any) => {

        const data = resp.data || {};
        this.insertFile({
          type: this.file.business,
          pk_id: this.pk_id,
          name: data.name || "",
          file_path: data.fileName || "",
          extension: this.getExtension(data),
          mime: file.fileType || "",
          size: file.size || 0,
          product_id: this.product_id,
          only_one:this.onlyOne,
          object_id:this.objectId,
          list_pk_id:this.list_pk_id,
          folder: this.file.path
        });
      });
  }

  closePopup(): void {
    this.subs.add(
      timer(4000)
        .pipe(take(1))
        .subscribe(() => {
          this.e_close.emit(true);
        })
    );
  }


  detectData = () => {
    let file = this.file._get(true);
    const file_old: IFile[] = (file.old || []).filter((item: IFile) => {
      return !item.id && item.file_path && item.name
    });
    const file_del:IFile[] = (file.del || []).filter((item:IFile)=>{
      return item.id
    });
    if (!file_del.length && !file.add?.length && !file_old.length) {
      this.e_close.emit(true);
      return;
    }
    if (file_old.length) {
      this.insert_old_success = 0;
      this.list_insert_old = file_old;
      this.insertFileOld(this.list_insert_old[0])
    } 

    if (file.add?.length > 0) {
     
      this.list_waiting = file.add;
      this.$upload.next(this.list_waiting[0]);
      this.list_waiting.splice(0, 1)
    }
    if (file_del.length > 0) {
      this.list_file_remove = file_del.map((item: IFile) => {
        return item.id;
      })
      this.deleteFile(this.list_file_remove);
    }

  };

  insertFile(data: IParamInsertFile): void {
    Config_ConfigFileService.insert$(data, this.alertActionService).pipe(take(1), finalize(() => {
      if (this.item_upload) {
        this.list_success.push(this.item_upload);
        this.item_upload = null;
      }
      if (this.detectCloseTrue()) {
        this.closePopup();
        return;
      }
      if (this.list_waiting.length) this.$upload.next(this.list_waiting.splice(0, 1)[0]);
    })).subscribe((res) => {

    })
  }

  insertFileOld(file: IFile): void {
    
    Config_ConfigFileService.insert$(
      {
        type: this.file.business,
        pk_id: this.pk_id,
        name: file.name || "",
        file_path: file.file_path || "",
        extension: this.getExtension(file),
        mime: file.mime || "",
        size: file.size || 0,
        product_id: this.product_id,
        only_one:this.onlyOne,
        object_id: this.objectId,
        list_pk_id:this.list_pk_id,
        folder: this.file.path,
      }
      , this.alertActionService).pipe(take(1), finalize(() => {
        this.insert_old_success++;
        if (this.detectCloseTrue()) {
          this.closePopup();
          return;
        }
        if (this.list_insert_old[this.insert_old_success]) this.insertFileOld(this.list_insert_old[this.insert_old_success]);
      })).subscribe(() => {

      })
  }

  deleteFile = (id: number[]) => {
    Config_ConfigFileService.delete_list$({ ids: id }, this.alertActionService).pipe(take(1), finalize(() => {
      this.remove_success = this.list_file_remove.length;
      if (this.detectCloseTrue()) {
        this.closePopup();
      }
    })).subscribe(() => {

    })

  };

  getExtension(file: any): string {
    const fileName = file.name?.split(".");
    if (fileName?.length > 0) {
      return fileName[fileName.length - 1];
    } else {
      return "";
    }
  }
}


export interface IFileLocal {
  name: string;
  size: number;
  fileType: string;
  encodeType: string;
  file_data: string;
  error?: boolean;
}
