import { MatSelectModule } from "@angular/material/select";
import { SelectBankComponent } from "./select-bank.component";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgModule } from "@angular/core";

const materialList = [MatSelectModule];

@NgModule({
  declarations: [SelectBankComponent],
  exports: [SelectBankComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class SelectBankComponentModule {}
