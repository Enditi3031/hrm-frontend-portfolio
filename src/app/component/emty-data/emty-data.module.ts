import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { EmtyDataComponent } from "./emty-data.component";

import { MatIconModule } from "@angular/material/icon";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatRadioModule } from "@angular/material/radio";
import { TranslateModule } from "@ngx-translate/core";

const materialList = [MatIconModule, MatDatepickerModule, MatRadioModule];

@NgModule({
  declarations: [EmtyDataComponent],
  imports: [CommonModule, TranslateModule, materialList],
  exports: [EmtyDataComponent],
})
export class ComponentEmtyDataModule {}
