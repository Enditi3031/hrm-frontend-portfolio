import { NgModule } from "@angular/core";
import { LayoutColumDirective } from "./layout-colum.directive";
import { PopupWindowDirective } from "./layout-windown.directive";
@NgModule({
    declarations: [ LayoutColumDirective ,PopupWindowDirective],
    exports: [ LayoutColumDirective ,PopupWindowDirective]
  })
  export class LayoutDirectiveModule {}