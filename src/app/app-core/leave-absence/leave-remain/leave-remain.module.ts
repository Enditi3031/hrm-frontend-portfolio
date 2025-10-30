import { ComponentSelectStatusdModule } from '~/component/component-select/select-status/select-status.module';
import { ComponentSelectHrmStaffIdModule } from '~/component/component-select';
import { ComponentSearchPersonnelModule } from '~/component/component-search/search-personnel/search-personnel.module';
import { ComponentLoadingModule } from '~/component/loading/loading.module';
import { ComponentLabelModule } from '~/component/label/label.module';
import { ComponentTableModule } from '~/component/table';
import { ComponentInputModule } from '~/component/input';
import { ComponentButtonModule } from '~/component/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { GetListRemainComponent } from './get-list/get-list-remain';
import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProcessLeaveRemain } from './process/process';

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule,
  ComponentSelectHrmStaffIdModule,
  ComponentSelectStatusdModule,
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
  MatSelectModule,
  MatFormFieldModule
];

const childRoutes: Routes = [
    { path: "", redirectTo: "remain" },
    { path: "remain", component: GetListRemainComponent }
];

@NgModule({
    declarations: [GetListRemainComponent, ProcessLeaveRemain],
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule.forChild(childRoutes),
        FormsModule,
        ReactiveFormsModule,
        materialList,
        componentList,
        
    ],
   
})
export class LeaveRemainModule {}