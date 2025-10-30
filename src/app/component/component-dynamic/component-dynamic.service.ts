import { Injectable } from "@angular/core";
import { Subject } from "rxjs";
import { IFile } from "~/services/api";
import { CODE_PRINTS } from "~/utils";

@Injectable({
  providedIn: "root",
})
export class ComponentDynamicService {
  constructor() { }

  private readonly $view_task = new Subject<{id:number}>();
  view_task$ = this.$view_task.asObservable();


  private readonly $productionExperience = new Subject<{ drawCode: string, keyWord: string }>();
  productionExperience$ = this.$productionExperience.asObservable();

  private readonly $item_qr = new Subject<{ code: string; name: string }>();
  item_qr$ = this.$item_qr.asObservable();

  private readonly $info_object = new Subject<number>();
  info_object$ = this.$info_object.asObservable();

  private readonly $list_image = new Subject<{ index: number, list: IFile[] }>();
  list_image$ = this.$list_image.asObservable();

  private readonly $seen_file = new Subject<IFile>();
  seen_file$ = this.$seen_file.asObservable();

  private readonly $upload_file = new Subject<{ pk_id: number, product_id: number, onlyOne: boolean, file: any; objectId: number, list_pk_id:number[] }>();
  upload_file$ = this.$upload_file.asObservable();

  private readonly $print = new Subject<{ code: string, title: string; data: any ,isPaddingArray?:boolean}>();
  print$ = this.$print.asObservable();

  viewTask(data: {id:number }): void {
    this.$view_task.next(data);
  }

  showProductionExperience(data: { drawCode: string, keyWord: string }): void {
    this.$productionExperience.next(data);
  }

  showQr(code: string, name: string): void {
    this.$item_qr.next({ code: code, name: name });
  }

  uploadFile(data: { pk_id: number, product_id: number, onlyOne: boolean, file: any, objectId: number,list_pk_id:number[] }): void {

    let file = data.file._get(true);

    const file_old: IFile[] = (file.old || []).filter((item: IFile) => {
      return !item.id && item.file_path && item.name
    });

    const file_del: IFile[] = (file.del || []).filter((item: IFile) => {
      return item.id
    });

    if (!file_del.length && !file.add?.length && !file_old.length) return;
    this.$upload_file.next(data);
  }

  seenImages(data: { index: number, list: IFile[] }): void {
    this.$list_image.next(data);
  }

  seenFile(data: IFile): void {
    console.log('file', data);
    
    this.$seen_file.next(data);
  }

  showInfoObject(objectId: number): void {
    this.$info_object.next(objectId);
  }

  print(data: { code: CODE_PRINTS, title: string; data: any, no:string,isPaddingArray?:boolean }): void {
    console.log('sd', data);
    
    this.$print.next(data);
  }


}

