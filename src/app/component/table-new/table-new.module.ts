import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainComponent } from './main/main.component';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ItemTdComponent } from './ui/item-td/item-td.component';
import { ComponentButtonModule } from '../button';
import { ComponentInputModule } from '../input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ComponentLoadingModule } from '../loading/loading.module';
import { ActionDirectiveModule } from '~/directive/action';
import { MatCheckboxModule } from '@angular/material/checkbox';



@NgModule({
  declarations: [
    MainComponent,
    ItemTdComponent
  ],
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    FormsModule,
    ActionDirectiveModule,
    ComponentButtonModule,
    ComponentInputModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatCheckboxModule,
    ComponentLoadingModule
  ],
  exports:[MainComponent]
})
export class TableNewModule { }
