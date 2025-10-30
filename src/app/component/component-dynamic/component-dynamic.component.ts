import { Subscription, of } from 'rxjs';
import { Component, ComponentFactoryResolver, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { AlertActionService, IAlertMessage } from '../alert/alert-action/alert-action.service';
import { debounceTime, switchMap, take } from 'rxjs/operators';
import { ComponentDynamicService } from './component-dynamic.service';
import { MatDialog } from '@angular/material/dialog';
import { IFile } from '~/services/api';
import { PrintDialogComponent } from './print-dialog/print-dialog.component';

@Component({
    selector: 'app-component-dynamic',
    templateUrl: './component-dynamic.component.html',
    styleUrls: ['./component-dynamic.component.scss']
})
export class ComponentDynamicComponent implements OnInit, OnDestroy {

    constructor(
        private alertService: AlertActionService,
        private cfr: ComponentFactoryResolver,
        private componentDynamicService: ComponentDynamicService,
        private dialog: MatDialog
    ) { }

    @ViewChild("alert_message", { read: ViewContainerRef, static: true })
    alert_message: ViewContainerRef;

    @ViewChild("upload", { read: ViewContainerRef, static: true })
    upload: ViewContainerRef;

    @ViewChild("view_task", { read: ViewContainerRef, static: true })
    view_task: ViewContainerRef;

    @ViewChild("seen_file", { read: ViewContainerRef, static: true })
    seen_file: ViewContainerRef;

    @ViewChild("seen_image", { read: ViewContainerRef, static: true })
    seen_image: ViewContainerRef;

    subs = new Subscription();

    ngOnInit(): void {
        this.onGetAlertMessage();
        this.onProductionExperience();
        this.onViewTask();
        this.onShowQr();
        this.onPrint();
        this.onShowObject();
        this.onGetSeenImage();
        this.onGetUpload();
        this.onSeenFile();
    }

    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }

    //----------------------------------------ALERT----------------------------------------

    onGetAlertMessage(): void {
        this.subs.add(
            this.alertService.message$.pipe(debounceTime(500), switchMap((data_sw) => { return of(data_sw) })).subscribe((data) => {
                this.loadDynamicComponentAlertMessage(data);
            })
        );
    }

    async loadDynamicComponentAlertMessage(data: IAlertMessage): Promise<void> {
        const { ComponentAlertAction } = await import(
            "../alert/alert-action/alert-action.component"
        );
        const componentFactory =
            this.cfr.resolveComponentFactory(ComponentAlertAction);
        if (!this.alert_message) return;
        const component = this.alert_message.createComponent(componentFactory);
        component.instance.data = data;
        this.subs.add(
            component.instance.e_close.pipe(take(1)).subscribe(() => {
                component.destroy();
            })
        );
    }

        //----------------------------------------ALERT----------------------------------------

        onGetUpload(): void {
            this.subs.add(
                this.componentDynamicService.upload_file$.subscribe((data) => {
                    this.loadDynamicComponentUpload(data);
                })
            );
        }
    
        async loadDynamicComponentUpload(data:{pk_id:number, product_id:number,onlyOne:boolean, file:any, objectId:number,list_pk_id:number[]}): Promise<void> {
            const { UploadFileComponent } = await import(
                "./upload-file/upload-file.component"
            );
            const componentFactory =
                this.cfr.resolveComponentFactory(UploadFileComponent);
            if (!this.upload) return;
            const component = this.upload.createComponent(componentFactory);
            component.instance.pk_id = data.pk_id;
            component.instance.list_pk_id = data.list_pk_id;
            component.instance.product_id = data.product_id;
            component.instance.objectId = data.objectId;
            component.instance.file = data.file;
            component.instance.onlyOne = data.onlyOne;
            this.subs.add(
                component.instance.e_close.pipe(take(1)).subscribe(() => {
                    component.destroy();
                })
            );
        }

    //---------------------------------------- Production Experience ----------------------------------------

    onProductionExperience(): void {
        this.subs.add(
            this.componentDynamicService.productionExperience$.subscribe((data) => {
                this.loadProductionExperience(data);
            })
        );
    }

    onViewTask(): void {
        this.subs.add(
            this.componentDynamicService.view_task$.subscribe((data) => {
                this.loadViewTask(data);
            })
        );
    }

    async loadViewTask(data: {id:number}): Promise<void> {
        const { ViewTaskComponent } = await import(
            "./view-task/view-task.component"
        );

        const componentFactory =
            this.cfr.resolveComponentFactory(ViewTaskComponent);
        const component = this.view_task.createComponent(componentFactory);
        component.instance.id = data.id;
        this.subs.add(
            component.instance.e_close.pipe(take(1)).subscribe(() => {
                component.destroy();
            })
        );

    }

    async loadProductionExperience(data: {drawCode:string, keyWord:string}): Promise<void> {
      
    }


    onSeenFile(): void {
        this.subs.add(
            this.componentDynamicService.seen_file$.subscribe((data) => {
                this.loadFile(data);
            })
        );
    }

    async loadFile(data: IFile): Promise<void> {
        const { SeenFileComponent } = await import(
            "./seen-file/seen-file.component"
        );

        const componentFactory =
            this.cfr.resolveComponentFactory(SeenFileComponent);
        if (!this.seen_file) return;
        const component = this.seen_file.createComponent(componentFactory);
        component.instance.file = data;
        this.subs.add(
            component.instance.e_close.pipe(take(1)).subscribe(() => {
                component.destroy();
            })
        );
    }

    //---------------------------------------- QR ----------------------------------------

    onShowQr(): void {
        this.subs.add(
            this.componentDynamicService.item_qr$.subscribe(async (data) => {
                const { PopupShowQrComponent } = await import(
                    "./popup-show-qr/popup-show-qr.component"
                );
                this.dialog.open(PopupShowQrComponent, {
                    disableClose: false,
                    data: data,
                    panelClass: 'dialog-no-padding',
                    width: '500px'
                });
            })
        );
    }

    //---------------------------------------- QR ----------------------------------------

    onShowObject(): void {
     
    }



    //---------------------------------------- PRINT_EXPORT ----------------------------------------
    onPrint(): void {
        this.subs.add(
            this.componentDynamicService.print$.subscribe((data) => {
                this.dialog.open(PrintDialogComponent, {
                    width: "950px",
                    data: data
                });
            })
        );
    }
    //---------------------------------------- SEEN IMAGE ----------------------------------------
    
    onGetSeenImage(): void {
        this.subs.add(
            this.componentDynamicService.list_image$.subscribe((data) => {
                this.loadDynamicComponentSeenImage(data);
            })
        );
    }

    async loadDynamicComponentSeenImage(data:{index:number, list:IFile[]}): Promise<void> {
        const { SeenImageComponent } = await import(
            "./seen-image/seen-image.component"
        );
        const componentFactory =
            this.cfr.resolveComponentFactory(SeenImageComponent);
        if (!this.seen_image) return;
        const component = this.seen_image.createComponent(componentFactory);
        component.instance.list_media = data.list;
        component.instance.index_image = data.index || 0;
        this.subs.add(
            component.instance.e_close_popup.pipe(take(1)).subscribe(() => {
                component.destroy();
            })
        );
    }

}
