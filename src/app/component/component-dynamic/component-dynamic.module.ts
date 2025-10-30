import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentDynamicComponent } from './component-dynamic.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialogModule } from '@angular/material/dialog'
import { MatTooltipModule } from '@angular/material/tooltip';
//import { ViewExperienceModule } from './view-experience/view-experience.module';
import { ComponentPopupShowQrModule } from './popup-show-qr/popup-show-qr.module';
import { PrintDialogModule } from './print-dialog/print-dialog.module';
import { ViewTaskModule } from './view-task/view-task.module';


@NgModule({
  declarations: [
    ComponentDynamicComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    MatDialogModule,
    MatTooltipModule,
    PrintDialogModule,
    ComponentPopupShowQrModule,
    ViewTaskModule
  ],
  exports: [ComponentDynamicComponent]
})
export class ComponentDynamicModule { }
