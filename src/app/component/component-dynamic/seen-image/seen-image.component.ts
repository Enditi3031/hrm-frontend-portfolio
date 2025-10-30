import { globals } from '~/common-globals';

import { Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';

import {  timer } from 'rxjs';
import { take } from 'rxjs/operators';
import { ImageErrorHandlerUtils } from '~/utils/image-handle/image-err';
import { IFile } from '~/services/api';

@Component({
  selector: 'app-seen-image',
  templateUrl: './seen-image.component.html',
  styleUrls: ['./seen-image.component.scss']
})
export class SeenImageComponent implements OnInit {

  constructor(private globals: globals){}

  @ViewChild('list_ul_media') element_ref: ElementRef | null = null;
  @ViewChild('video') video_element_ref: ElementRef | null = null;
  @ViewChild('media_parent_element') media_parent_element_ref: ElementRef | null = null;

  @Output() e_close_popup = new EventEmitter<boolean>();
  @Input() list_media: IFile[] = [];
  @Input() index_image: number = 0;

  readonly domain_get_file = this.globals.apiUploadFile.get

  @HostListener('window:keyup', ['$event']) keyUpExitPopup(event: KeyboardEvent){
    if (event.key === 'Escape'){
      this.e_close_popup.emit(true);
    }
    if (event.key === 'ArrowLeft'){
      if (this.index_image == 0) return;
      this.clickTurnLeft();
    }
    if (event.key === 'ArrowRight'){
      if (this.index_image == this.list_media.length-1) return;
      this.clickTurnRight();
    }
  }
    //chặn key down
    @HostListener('window:keydown', ['$event']) keydown(event: KeyboardEvent){
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Escape'){
     event.preventDefault()
    }
  }



  IsIconLeft: boolean = false;
  IsIconRight: boolean = false;
  scrollx: number = 0;
  minScrollx: number = 0; // giá trị TỐI THIỂU scroll tới được
  maxScrollx: number = 0; // giá trị TỐI ĐA scroll tới được
  old_index_image: number = 0; // vị trí ảnh trước
  totalImage: number = 0;
  element: any;

  ngOnInit(){
    this.checkIconLeftRight(this.index_image);
    this.old_index_image = this.index_image;
  }

  ngAfterViewInit(): void{
    this.totalImage = this.checkTotalImageListView();
    this.scrollIntoFirstIndex();
    this.caculateValueMinMaxScrollX();
  }

  ngOnDestroy(): void {
  }

  clickOpenFile(file:IFile): void{
    window.open(this.domain_get_file+file.type+'/'+file.file_path);
  }

  //kiểm tra có bao nhiêu ảnh hiện trên list ul media
  checkTotalImageListView(): number {
    if (this.element_ref){
      this.element = this.element_ref.nativeElement as HTMLElement;
      return Math.floor(this.element.offsetWidth/150)
    }else return 0;
  }

  // tính giá trị min max và giá trị scroll hiện tại
  caculateValueMinMaxScrollX(){
    this.minScrollx = -150 * Math.floor(this.totalImage/2);
    this.maxScrollx = 150 * (this.list_media.length -1 - Math.floor(this.totalImage/2));
    this.scrollx = (this.index_image - Math.floor(this.totalImage/2))*150
  }

  scrollIntoFirstIndex(): void{
    if(!this.element_ref) return;
    const halffTotalImage = Math.floor(this.totalImage/2);
    let indexFirstScroll: number = this.index_image + halffTotalImage; // vị trí scroll đến ảnh, khi người dùng click ảnh từ kho ảnh, mặc định sẽ scroll đến giữa list ul
    if (this.list_media.length-1 < this.checkTotalImageListView()) indexFirstScroll = this.index_image;
    else if (this.index_image <= halffTotalImage) indexFirstScroll = this.index_image
    else if (this.index_image >= this.list_media.length - halffTotalImage ) indexFirstScroll = this.list_media.length - 1

    const element = (this.element_ref.nativeElement as HTMLElement).childNodes[indexFirstScroll] as HTMLElement;
    timer(100).pipe(take(1)).subscribe(()=>{
      element.scrollIntoView();
    })
  }


  checkIconLeftRight(index: number){
    if (index==0) this.IsIconLeft = false;
    else this.IsIconLeft = true;
    if (index==this.list_media.length-1) this.IsIconRight = false;
    else this.IsIconRight = true;
  }

  clickEventChangeIndexMediaSeen(index: number){
    this.old_index_image = this.index_image;
    this.index_image = index;

    this.checkIconLeftRight(index);
    this.scrollToImageAfterClick();
  }

  scrollToImageAfterClick(){

    const totalScroll =  this.index_image < this.old_index_image ? this.old_index_image - this.index_image : this.index_image - this.old_index_image;
    const scrollImage = this.index_image < this.old_index_image ? - totalScroll * 150 : totalScroll * 150;

    this.element.scroll({
      left: this.scrollx = this.scrollx + scrollImage,
      behavior: "smooth",
    });
    if (this.scrollx < this.minScrollx) this.scrollx = this.minScrollx;
    if (this.scrollx > this.maxScrollx) this.scrollx = this.maxScrollx;
  }

  clickEventExitPopup(){
    this.e_close_popup.emit(true);
  }

  clickTurnLeft(){
    this.old_index_image = this.index_image;
    if (this.index_image!=0){
      this.index_image--;
    }
    this.checkIconLeftRight(this.index_image);
    this.element.scroll({
      left: this.scrollx = this.scrollx - 150,
      behavior: "smooth",
    });
    if (this.scrollx < this.minScrollx) this.scrollx = this.minScrollx;

  }

  clickTurnRight(){
    this.old_index_image = this.index_image;
    if (this.index_image != this.list_media.length-1){
      this.index_image++;
    }
    this.checkIconLeftRight(this.index_image);
    this.element.scroll({
      left: this.scrollx = this.scrollx + 150,
      behavior: "smooth",
    });
    if (this.scrollx > this.maxScrollx) this.scrollx = this.maxScrollx;
  }

  errorEventLoadImageError(event: any, file:IFile){
    ImageErrorHandlerUtils.onLoadImageError(event,file);
  }

  getExtension(file: IFile): string {
    const fileName = file.name.split(".");
    if (fileName?.length > 0) {
      return fileName[fileName.length - 1];
    } else {
      return "";
    }
  }


  clickOutImgToClosePopup(event:Event){
    if(!event.target) return;
    if (!this.media_parent_element_ref) return;
    const parent = this.media_parent_element_ref.nativeElement as HTMLElement;
    if (event.target instanceof Node){
      if (parent.contains(event.target)){
        setTimeout(() => {
          this.e_close_popup.emit(true);
        }, 300);
      }
    }
  }
}


