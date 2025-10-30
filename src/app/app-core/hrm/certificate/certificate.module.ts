import { MatCardModule } from '@angular/material/card';
import { RouterModule, Routes } from "@angular/router";
import { CertificateGetListComponent } from "./get-list/get-list";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { ComponentButtonModule } from '~/component/button';
import { ComponentInputModule } from '~/component/input';
import { ComponentTableModule } from '~/component/table';
import { ComponentLabelModule, ComponentLoadingModule } from '~/component';
import { ComponentSearchPersonnelModule } from '~/component/component-search/search-personnel/search-personnel.module';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ProcessCertificateComponent } from './process/process.component';


const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: CertificateGetListComponent },
];
@NgModule({
  imports: [
    CommonModule,
    componentList,
    materialList,
    TranslateModule,
    FormsModule,
    RouterModule.forChild(childRoutes),
    ReactiveFormsModule,
    MatDialogModule,
  
],
  declarations: [CertificateGetListComponent, ProcessCertificateComponent],
  schemas: [],
})

export class CertificateModule {}
