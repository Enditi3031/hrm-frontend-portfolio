import { Component, OnInit, AfterViewInit, Input } from "@angular/core";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";

@Component({
  selector: "group-column-armchart",
  templateUrl: "./group-column-amchart.component.html",
  styleUrls: ["./group-column-amchart.component.scss"],
})
export class GroupColumnAmChartComponent implements OnInit, AfterViewInit {
  @Input() fieldOx = "year";
  @Input() dataSeries: any = [];
  @Input() dataChart: any = [];
  constructor() { }

  ngOnInit() { }

  ngOnChanges() {
    this.renderChart(this.dataSeries, this.dataChart);
  }
  renderChart(series = [], data = []) {
    // Create chart instance
    const chart = am4core.create("chartdiv", am4charts.XYChart);
    am4core.useTheme(am4themes_animated);
    chart.logo.__disabled = true;
    // Add data

    chart.colors.list = [
      am4core.color("#46a53f"),
      am4core.color("#f2673a"),
      am4core.color("#01aabf"),
      am4core.color("#FF6F91"),
      am4core.color("#FF9671"),
      am4core.color("#FFC75F"),
      am4core.color("#F9F871"),
      am4core.color("#d98405"),
      am4core.color("#5c90b8"),
      am4core.color("#9c96d2"),
      am4core.color("#8dd9d5"),
      am4core.color("#3764b7"),
      am4core.color("#00adc1"),
    ];
    chart.data = data;

    // Create category axis
    const categoryAxis = chart.xAxes.push(new am4charts.CategoryAxis());
    categoryAxis.dataFields.category = "year";
    // categoryAxis.title.text = "Tháng";

    categoryAxis.renderer.grid.template.location = 0;
    // categoryAxis.dataFields.category = "day";
    categoryAxis.renderer.minGridDistance = 10;
    categoryAxis.fontSize = 11;
    categoryAxis.renderer.labels.template.dy = 5;

    // Create value axis
    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.title.text = "Value";

    // Create series for each region
    function createSeries(field: string, name: string) {
      const series = chart.series.push(new am4charts.ColumnSeries());
      series.name = name;
      series.dataFields.valueY = field;
      series.dataFields.categoryX = "year";
      series.columns.template.tooltipText = "{name}: {valueY}";
      series.columns.template.fillOpacity = 0.8;
      return series;
    }

    series.map((seri: any) => {
      if (seri.field && seri.name) createSeries(seri.field, seri.name);
    });

    // Add legend
    chart.legend = new am4charts.Legend();

    // Finally, make the chart animate on load
    chart.appear();
  }
  ngAfterViewInit() { }
}
