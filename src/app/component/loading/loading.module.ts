import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentLoadingBasic } from './loading-basic.component';

const componentList = [
    ComponentLoadingBasic
]

@NgModule({
    imports: [
        CommonModule
    ],
    declarations: [componentList],
    exports: [componentList]
})
export class ComponentLoadingModule { }
