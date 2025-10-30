import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderMatComponent } from './header-mat.component';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { SearchListModule } from '../component-search/search-list/search-list.module';
import { ComponentButtonModule } from '../button';
import { ComponentInputModule } from '../input';


@NgModule({
  declarations: [
    HeaderMatComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatDialogModule,
    TranslateModule,
    ReactiveFormsModule,
    SearchListModule,
    ComponentButtonModule,
    ReactiveFormsModule,
    FormsModule,
    ComponentInputModule
  ],
  exports:[HeaderMatComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HeaderMatModule { }
