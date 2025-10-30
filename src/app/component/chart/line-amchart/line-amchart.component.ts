import {
  Component,
  OnInit,
  Inject,
  NgZone,
  Input,
  PLATFORM_ID,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4charts from "@amcharts/amcharts4/charts";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import am4lang_vi_VN from "@amcharts/amcharts4/lang/vi_VN";

@Component({
  selector: "app-line-amchart",
  templateUrl: "./line-amchart.component.html",
})
export class ChartDemoComponent implements OnInit {
  private chartRoot: am4charts.XYChart;

  @Input() changeDay = false;

  @Input() unitOy = "";
  @Input() symbol = "";
  @Input() dataChart: any = [];
  @Input() Xlabel = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private zone: NgZone
  ) {
    am4core.useTheme(am4themes_animated);
  }

  ngOnInit() {
   }

  ngOnDestroy() {
    // Clean up chart when the component is removed
    this.browserOnly(() => {
      if (this.chartRoot) {
        this.chartRoot.dispose();
      }
    });
  }

  // Run the function only in the browser
  browserOnly(f: () => void) {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => { f() });
    }
  }

  ngAfterViewInit() {
    this.browserOnly(() => {
      // Create root element
      const chart = am4core.create("chartdiv", am4charts.XYChart);
      // Ẩn logo
      chart.logo.__disabled = true;
      chart.logo.fontSize = 0;
      // đổi thời gian locale
      chart.language.locale = am4lang_vi_VN;

      chart.paddingRight = 20;
      chart.data = this.dataChart.data;
      chart.colors.list = [
        am4core.color("#01aabf"),
        am4core.color("#f2673a"),
        am4core.color("#46a53f"),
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

      const dateAxis = chart.xAxes.push(new am4charts.DateAxis());
      dateAxis.dateFormats.setKey("day", "dd/MM/yyyy"); //  month label
      dateAxis.periodChangeDateFormats.setKey("day", "dd/MM/yyyy"); // label of next month
      dateAxis.renderer.grid.template.location = 0;

      const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
      valueAxis.renderer.line.strokeOpacity = 1;
      valueAxis.renderer.line.strokeWidth = 2;
      // Thay đổi khoảng cách tại đỉnh và đáy trục y
      valueAxis.extraMax = 0.1; // Tăng khoảng cách ở đỉnh
      valueAxis.extraMin = 0.1; // Tăng khoảng cách ở đáy

      // // Thêm nhãn trục y ở trên đầu
      valueAxis.title.text = this.unitOy; // Đặt nhãn
      valueAxis.title.contentAlign = "left"; // Đặt vị trí của nhãn ở trên đầu
      valueAxis.title.fontWeight = "500"; // Căn đều và in đậm
      valueAxis.renderer.minGridDistance = 30; // Khoảng cách giữa các dấu chia trục y

      // Tạo định dạng cho giá trị trên trục y
      valueAxis.numberFormatter = new am4core.NumberFormatter();
      valueAxis.numberFormatter.numberFormat = "#,###.#"; // Định dạng số với dấu phẩy phân cách hàng nghìn và 1 chữ số thập phân
      valueAxis.numberFormatter.bigNumberPrefixes = [
        { number: 1e3, suffix: "K" },
        { number: 1e6, suffix: "M" },
      ]; // Thêm hậu tố K và M cho số lớn

      for (let i = 0; i < this.dataChart.series.length; i++) {
        const item: any = this.dataChart.series[i];
        this.createSeries(chart, item.value, item.x, item.name);
      }
      // Add legend
      chart.legend = new am4charts.Legend();
      chart.legend.itemContainers.template.events.on(
        "over",
        function (event: any) {
          const segments = event.target.dataItem.dataContext.segments;
          segments.each(function (segment: any) {
            segment.isHover = true;
          });
        }
      );

      chart.legend.itemContainers.template.events.on(
        "out",
        function (event: any) {
          const segments = event.target.dataItem.dataContext.segments;
          segments.each(function (segment: any) {
            segment.isHover = false;
          });
        }
      );
      if (this.changeDay) {
        chart.scrollbarX = new am4core.Scrollbar();
        chart.scrollbarX.parent = chart.bottomAxesContainer;
      }
      chart.legend.fontWeight = "500";
      chart.cursor = new am4charts.XYCursor();
      chart.cursor.behavior = "zoomY";
    });
  }

  // Create series
  createSeries = (
    chart: am4charts.XYChart,
    y: string,
    x: string,
    name: string
  ) => {
    const series = chart.series.push(new am4charts.LineSeries());
    series.dataFields.valueY = y;
    series.dataFields.dateX = x;
    series.name = name;
    series.tooltipText = "{name}: [bold]{valueY}[/] " + this.symbol;
    series.strokeWidth = 2;
    series.visible = false;

    const bullet = series.bullets.push(new am4charts.CircleBullet());
    bullet.circle.strokeWidth = 2;
    bullet.circle.radius = 3;
    bullet.tooltipText = "{valueY.value}";

    const labelBullet: any = bullet.createChild(am4core.Label);
    labelBullet.text = "{valueY.value}";
    labelBullet.dy = -20;
    labelBullet.dx = -4;

    const hs = series.segments.template.states.create("hover");
    hs.properties.strokeWidth = 3;
    series.segments.template.strokeWidth = 1;
  };
}
