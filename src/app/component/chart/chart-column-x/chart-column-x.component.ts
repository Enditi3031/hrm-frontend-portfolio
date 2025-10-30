import {
  Component,
  Input,
  NgZone,
  OnChanges,
  OnInit,
  SimpleChanges,
} from "@angular/core";

import { TranslateService } from "@ngx-translate/core";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import { IColumnChart } from "~/utils";


@Component({
  selector: 'app-chart-column-x',
  templateUrl: './chart-column-x.component.html',
  styleUrls: ['./chart-column-x.component.scss']
})
export class ChartColumnXComponent implements OnInit {

constructor(private translate: TranslateService, private ngZone: NgZone) {}


  @Input() category: IColumnChart[] = [];

  @Input() minHeight = "500px";
  @Input() fontSize = "10px";
  @Input() idChart = "chartdiv";
  @Input() noOfColor = 8;
  @Input() data: any[] = [];
  @Input() cols: string;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["data"]) {
      console.log("ngOnChanges", this.data);
      setTimeout(() => {
        this.showsads();
      }, 500);
      this.ngZone.runOutsideAngular(() => {
        this.showsads();
      });
    }
  }

  ngOnInit(): void {}

  /* Chart code */
  // Create root element
  // https://www.amcharts.com/docs/v5/getting-started/#Root_element
  showsads() {
    /* Enable theme(s) */
    am4core.useTheme(am4themes_animated);
    // Themes end
    
    let chart = am4core.create(this.idChart, am4charts.XYChart);
    
    chart.data = this.data;

    //create category axis for years
    let categoryAxis = chart.yAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = this.cols;
    categoryAxis.renderer.inversed = true;
    categoryAxis.renderer.grid.template.location = 0;
    
    //create value axis for income and expenses
    let valueAxis = chart.xAxes.push(new am4charts.ValueAxis());
    valueAxis.renderer.opposite = true;

    
    chart.colors.step = this.noOfColor;

    
    //create columns
    this.category.forEach((item, index) => {
      if(item.type=='column'){
        let series = chart.series.push(new am4charts.ColumnSeries());
        series.dataFields.categoryY = this.cols;
        series.dataFields.valueX = item.value;
        series.name = this.translate.instant(item.name);
        series.columns.template.fillOpacity = 0.5;
        series.columns.template.strokeOpacity = 0;
        series.tooltipText = `{name}: {valueX.value}`;
      }

      if(item.type=='line'){
        let lineSeries = chart.series.push(new am4charts.LineSeries());
        lineSeries.dataFields.categoryY = this.cols;
        lineSeries.dataFields.valueX = item.value;
        lineSeries.name = this.translate.instant(item.name);
        lineSeries.strokeWidth = 3;
        lineSeries.tooltipText = `{name}: {valueX.value}`;
      //add bullets
        let circleBullet = lineSeries.bullets.push(new am4charts.CircleBullet());
        circleBullet.circle.fill = am4core.color("#fff");
        circleBullet.circle.strokeWidth = 2;
      }
    
    });


    

    
    //add chart cursor
    chart.cursor = new am4charts.XYCursor();
    chart.cursor.behavior = "zoomY";
    
    //add legend
    chart.legend = new am4charts.Legend();
    chart.logo.__disabled = true;
  }
}
