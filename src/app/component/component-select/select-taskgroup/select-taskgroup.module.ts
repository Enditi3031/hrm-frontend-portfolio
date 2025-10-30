import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SelectTaskGroupComponent } from "./select-taskgroup.component";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

const materialList = [MatSelectModule];

@NgModule({
  declarations: [SelectTaskGroupComponent],
  exports: [SelectTaskGroupComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    ...materialList,
  ],
})
export class ComponentSelectTaskGroupModule {}
