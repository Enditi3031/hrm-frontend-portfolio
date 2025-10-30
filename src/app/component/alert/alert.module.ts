import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";

import { MatDialogModule } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { ComponentAlertDialog } from "./alert-dialog/alert-dialog.component";
import { ComponentAlertMessage } from "./alert-message/alert-message.component";
import { ComponentButtonModule } from "../button";
import { ComponentAlertAction } from "./alert-action/alert-action.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { ComponentInputModule } from "../input";
import { ComponentLoadingModule } from "../loading/loading.module";
import { ComponentLoadingDialog } from "./loading-dialog/alert-message.component";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { AlertConfirmComponent } from "./alert-confirm/alert-confirm.component";

const materialList = [
  MatDialogModule,
  MatIconModule,
  MatFormFieldModule,
  MatInputModule,
  MatProgressSpinnerModule,
];

const componentList = [
  ComponentAlertDialog,
  ComponentAlertMessage,
  ComponentAlertAction,
  ComponentLoadingDialog,
  AlertConfirmComponent
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    ComponentLoadingModule,
    materialList,
    ComponentButtonModule,
    FormsModule,
    ComponentInputModule,
    ReactiveFormsModule,
  ],
  declarations: [componentList],
  exports: [componentList],
  entryComponents: [componentList],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  
})
export class ComponentAlertModule {}
