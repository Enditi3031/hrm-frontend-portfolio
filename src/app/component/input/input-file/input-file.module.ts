import {
      CUSTOM_ELEMENTS_SCHEMA,
      NO_ERRORS_SCHEMA,
      NgModule,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";

const materialList = [
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatBadgeModule,
];

import { InputFileComponent } from "./input-file.component";
import { PopupFile } from "./popup-file/popup-file.component";
import { ComponentButtonModule } from "~/component/button";
import { MatBadgeModule } from "@angular/material/badge";

const componentList = [InputFileComponent, PopupFile];
@NgModule({
      declarations: [componentList],
      exports: [componentList],
      imports: [
            CommonModule,
            TranslateModule,
            FormsModule,
            ReactiveFormsModule,
            materialList,
            ComponentButtonModule,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
})
export class ComponentInputFileModule {}
