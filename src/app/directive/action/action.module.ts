import { NgModule } from '@angular/core';
import { ClickOutsideClosePopupDirective } from './action-click-outside.directive';
import { DebounceKeySearchTimeInputDirective } from './action-key-search-debounce.directive';
import { ActionScanDirective } from './action-scan.directive';
@NgModule({
    declarations: [ClickOutsideClosePopupDirective,DebounceKeySearchTimeInputDirective, ActionScanDirective],
    exports : [ ClickOutsideClosePopupDirective,DebounceKeySearchTimeInputDirective,ActionScanDirective ]
})
export class ActionDirectiveModule {}