
import { NgModule } from "@angular/core";
import { QuantityDirective } from "./quantity.directive";

@NgModule({
    declarations: [QuantityDirective],
    exports: [QuantityDirective]
})
export class QuantityDirectiveModule { }