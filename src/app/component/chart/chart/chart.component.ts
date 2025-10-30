import { IColumnChart } from '~/utils';
import {
  Component,
  Input,
  NgZone,
  OnChanges,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import { TranslateService } from "@ngx-translate/core";
@Component({
  selector: 'chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit {

  constructor(private translate: TranslateService, private ngZone: NgZone) { }

  @Input() category: IColumnChart[] = [];

  @Input() minHeight = "500px";
  @Input() fontSize = "10px";
  @Input() idChart = "chartdiv";
  @Input() noOfColor = 8;
  @Input() data: any[] = [];
  @Input() cols: string = "category";
  @Input() label: string = "";
  @Input() labelFontSize: number = 50;
  

  // [
  //   {
  //     "category": "One",
  //     "value1": 121,
  //     "value2": 255
  //   }, {
  //     "category": "Two",
  //     "value1": 211,
  //     "value2": 153
  //   }
  // ]

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["data"]) {
      setTimeout(() => {
        if (this.category[0].type == 'pie') {
          this.chartPie()
        } else {
          this.showsads();
        }
      }, 500);
      this.ngZone.runOutsideAngular(() => {
        if (this.category[0].type == 'pie') {
          this.chartPie()
        } else {
          this.showsads();
        }

      });
    }
  }

  ngOnInit(): void { }

  /* Chart code */
  // Create root element
  // https://www.amcharts.com/docs/v5/getting-started/#Root_element
  showsads() {
    /* Enable theme(s) */
    am4core.useTheme(am4themes_animated);

    /* Create the chart */
    const chart = am4core.create(this.idChart, am4charts.XYChart);
    chart.data = this.data;

    /* Set data */

    /* Add legend */
    chart.legend = new am4charts.Legend();

    /* Make automatic colors more distinctive by increasing steps */
    chart.colors.step = this.noOfColor;

    /* Add category axis */
    const categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = this.cols;
    categoryAxis.renderer.grid.template.location = 0;
    categoryAxis.renderer.minGridDistance = 30;

    /* Add value axis */
    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    this.category.forEach((item, index) => {
      if (item.type == 'line') {
        const series2 = chart.series.push(new am4charts.LineSeries());
        series2.tooltipText = `{name}: {valueX.value}`;
        series2.name = this.translate.instant(item.name);
        series2.dataFields.categoryX = this.cols;
        series2.dataFields.valueY = item.value;
        let circleBullet = series2.bullets.push(new am4charts.CircleBullet());
        circleBullet.circle.fill = am4core.color("#fff");
        circleBullet.circle.strokeWidth = 2;
      } else if (item.type == 'stacked_column') {
        const series1 = chart.series.push(new am4charts.ColumnSeries());
        series1.tooltipText = `{name}: {valueY.value}`;
        series1.name = this.translate.instant(item.name);
        series1.dataFields.categoryX = this.cols
        series1.dataFields.valueY = item.value;
        series1.stacked = true;
      } else {
        //Column
        const series1 = chart.series.push(new am4charts.ColumnSeries());
        series1.tooltipText = `{name}: {valueY.value}`;
        series1.name = this.translate.instant(item.name);
        series1.dataFields.categoryX = this.cols
        series1.dataFields.valueY = item.value;
      }
    });

    /* Add chart cursor */
    chart.cursor = new am4charts.XYCursor();
    chart.cursor.xAxis = categoryAxis;
    chart.cursor.fullWidthLineX = true;
    chart.cursor.lineX.strokeWidth = 0;
    chart.cursor.lineX.fill = am4core.color("#8F3985");
    chart.cursor.lineX.fillOpacity = 0.1;
    chart.logo.__disabled = true;
  }

  chartPie() {
    am4core.useTheme(am4themes_animated);
    // Create chart instance
    let chart = am4core.create(this.idChart, am4charts.PieChart);
    chart.colors.step = this.noOfColor;

    // Add and configure Series

    let pieSeries = chart.series.push(new am4charts.PieSeries());
    pieSeries.dataFields.value = this.category[0].value;
    pieSeries.dataFields.category = this.cols;
    // Let's cut a hole in our Pie chart the size of 30% the radius
    chart.innerRadius = am4core.percent(30);

    // Put a thick white border around each Slice
    pieSeries.slices.template.stroke = am4core.color("#fff");
    pieSeries.slices.template.strokeWidth = 2;
    pieSeries.slices.template.strokeOpacity = 1;
    pieSeries.slices.template
      // change the cursor on hover to make it apparent the object can be interacted with
      .cursorOverStyle = [
        {
          "property": "cursor",
          "value": "pointer"
        }
      ];

    pieSeries.alignLabels = false;
    pieSeries.labels.template.bent = true;
    pieSeries.labels.template.radius = 3;
    pieSeries.labels.template.padding(0, 0, 0, 0);

    pieSeries.ticks.template.disabled = true;

    // Create a base filter effect (as if it's not there) for the hover to return to
    let shadow = pieSeries.slices.template.filters.push(new am4core.DropShadowFilter);
    shadow.opacity = 0;

    // Create hover state
    let hoverState = pieSeries.slices.template.states.getKey("hover"); // normally we have to create the hover state, in this case it already exists

    // Slightly shift the shadow and make it more prominent on hover
    let hoverShadow = hoverState.filters.push(new am4core.DropShadowFilter);
    hoverShadow.opacity = 0.7;
    hoverShadow.blur = 5;

    // Add a legend
    chart.legend = new am4charts.Legend();
    let label = chart.seriesContainer.createChild(am4core.Label);
    label.text = this.label;
    label.horizontalCenter = "middle";
    label.verticalCenter = "middle";
    label.fontSize = this.labelFontSize;


    chart.data = this.data;
    chart.logo.__disabled = true;

  }
}
