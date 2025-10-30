import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputFileModule, ComponentInputModule} from "~/component/input";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { SearchModule,} from "~/component/component-search";
import { PopupInsertTaskComponent } from "./popup-insert-task.component";
import { CKEditorModule } from "ckeditor4-angular";
import { ComponentSelectHrmStaffIdModule, ComponentSelectTaskGroupModule } from "~/component/component-select";


const materialList = [
  MatCardModule,
  MatInputModule,
  MatButtonModule,
  MatMenuModule,
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
];

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  SearchModule,
  ComponentInputFileModule,
  ComponentSelectTaskGroupModule,
  ComponentSelectHrmStaffIdModule,
];

@NgModule({
  declarations: [
    PopupInsertTaskComponent
  ],
  imports: [
    CommonModule,
    materialList,
    componentList,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    CKEditorModule
  ],
  exports:[PopupInsertTaskComponent]
})
export class PopupInsertTaskModule { }
