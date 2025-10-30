import { NgModule } from '@angular/core';
import { PrintDirective } from "./print.directive";
@NgModule({
    declarations: [PrintDirective],
    exports : [ PrintDirective ]
})

export class PrintModule { }
