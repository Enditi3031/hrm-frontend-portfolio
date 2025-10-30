import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";

import { ChartDemoComponent } from "./line-amchart/line-amchart.component";
import {ChartColumnComponent} from "./chart-column/chart.component"
import { GroupColumnAmChartComponent } from "./group-column-amchart/group-column-amchart.component";
import { ChartColumnXComponent } from './chart-column-x/chart-column-x.component';
import { ChartComponent } from './chart/chart.component';
@NgModule({
  imports: [CommonModule, TranslateModule, FormsModule, ReactiveFormsModule],
  declarations: [ChartDemoComponent,GroupColumnAmChartComponent,ChartColumnComponent, ChartColumnXComponent, ChartComponent],
  exports: [ChartDemoComponent,GroupColumnAmChartComponent,ChartColumnComponent,ChartColumnXComponent,ChartComponent],
})
export class ChartModule {}
