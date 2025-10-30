import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";

import { MatDialogModule } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatInputModule } from "@angular/material/input";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { UploadFileComponent } from "./upload-file.component";
import { ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { MatProgressBarModule } from "@angular/material/progress-bar";

const materialList = [
  MatDialogModule,
  MatIconModule,
  MatFormFieldModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatProgressBarModule
];

const componentList = [
  UploadFileComponent
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    ComponentLoadingModule,
    materialList,
    ComponentButtonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  declarations: [componentList],
  exports: [componentList],
  entryComponents: [componentList],
})
export class UploadFileModule { }
