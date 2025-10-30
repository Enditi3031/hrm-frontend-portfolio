import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialogModule } from '@angular/material/dialog'
import { MatTooltipModule } from '@angular/material/tooltip';
import { PopupShowQrComponent } from './popup-show-qr.component';
import { NgxQRCodeModule } from '@techiediaries/ngx-qrcode';
import { ActionDirectiveModule } from '~/directive/action';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  declarations: [
    PopupShowQrComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    MatDialogModule,
    MatTooltipModule,
    MatIconModule,
    ActionDirectiveModule,
    NgxQRCodeModule,
  ],
  exports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
})
export class ComponentPopupShowQrModule { }
