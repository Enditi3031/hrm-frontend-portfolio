import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentButtonModule } from '~/component/button';
import { ComponentLoadingModule } from '~/component/loading/loading.module';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { ActionDirectiveModule } from '~/directive/action';
import { ComponentInputModule } from '~/component/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SanitizeHtmlServiceModule } from "~/services/sanitizehtml";
import { HeaderMatModule } from '~/component/header-mat';
import { SearchListModule } from '~/component/component-search/search-list/search-list.module';
import { SeenFileComponent } from './seen-file.component';
import { MatIconModule } from '@angular/material/icon';

const componentList = [
  ComponentButtonModule,
  ComponentLoadingModule,
  ComponentInputModule,
  HeaderMatModule,
  SearchListModule
];

const materialList = [MatCardModule, MatIconModule];

@NgModule({
  declarations: [
    SeenFileComponent
  ],
  imports: [
    CommonModule,
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    ActionDirectiveModule,
    SanitizeHtmlServiceModule,
  ]
})
export class SeenFileModule { }
