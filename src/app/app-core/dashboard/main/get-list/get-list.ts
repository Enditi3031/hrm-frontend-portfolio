import {
  Component,
  OnInit,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from "@angular/core";
import { Router } from "@angular/router";
import { MatTableDataSource } from "@angular/material/table";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Subscription } from "rxjs";
import {
  IDepartmentPositions,
  OrgNode,
  NodePosition,
  LegendItem,
  PositionArray,
} from "~/services/api/hrm/hrm.interface";
import { IParamGetList } from "~/services/api/param.interface";
import { Table } from "~/utils/models/table.interface";
import { take, finalize } from "rxjs/operators";
import { Hrm_MainService } from "~/services/api/hrm/main.service";

@Component({
  selector: "app-main",
  templateUrl: "./get-list.html",
  styleUrls: ["./get-list.scss"],
})
export class MainGetListComponent implements OnInit, AfterViewInit {
  @ViewChild("svgLines", { static: false }) svgRef!: ElementRef<SVGElement>;

  constructor(
    public router: Router,
    public globals: globals,
    private alertActionService: AlertActionService,
    private cdr: ChangeDetectorRef
  ) {}

  loading = false;
  showOrgChart = false;

  allNodes: OrgNode[] = [];
  nodePositions: Record<string, NodePosition> = {};

  legendItems: LegendItem[] = [
    { level: 0, label: "Lãnh đạo", colorClass: "level-0-color" },
    { level: 1, label: "Phòng ban", colorClass: "level-1-color" },
    { level: 2, label: "Chức vụ", colorClass: "level-2-color" },
  ];

  levelColors: Record<number, string> = {
    0: "level-0",
    1: "level-1",
    2: "level-2",
  };

  trackByNodeId(index: number, node: OrgNode): string {
    return node.id;
  }

  trackByLegendLevel(index: number, item: LegendItem): number {
    return item.level;
  }

  ngOnInit(): void {
    this.getList({});
  }

  ngAfterViewInit(): void {
    if (this.showOrgChart) {
      setTimeout(() => {
        this.drawConnections();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  subs = new Subscription();

  getList = (sendParams: Partial<IParamGetList> = {}) => {
    this.loading = true;

    this.subs.add(
      Hrm_MainService.get_list_department_position$(this.alertActionService)
        .pipe(
          take(1),
          finalize(() => {
            this.loading = false;
            this.cdr.detectChanges();
          })
        )
        .subscribe((res) => {
          console.log("API Response:", res);

          if (res.data) {
            this.convertDataToOrgChart(res.data);
            setTimeout(() => {
              this.calculateAllPositions();
              this.cdr.detectChanges();
              setTimeout(() => {
                this.drawConnections();
              }, 100);
            }, 50);
          }
        })
    );
  };

  formatPositions(positions: PositionArray[]): string {
    if (!positions || !Array.isArray(positions) || positions.length === 0) {
      return "Chưa có chức vụ";
    }
    return positions.map((pos) => pos.name).join(", ");
  }

  convertDataToOrgChart(data: IDepartmentPositions[]): void {
    this.allNodes = [];

    const ceoNode: OrgNode = {
      id: "ceo",
      name: "Ban giám đốc",
      level: 0,
    };
    this.allNodes.push(ceoNode);

    const departments = data.filter(
      (item) => !item.parent_id || item.parent_id === 0
    );

    departments.forEach((dept) => {
      const deptNode: OrgNode = {
        id: `dept-${dept.id}`,
        name: dept.name,
        level: 1,
        parent: "ceo",
      };
      this.allNodes.push(deptNode);

      if (
        dept.positions &&
        Array.isArray(dept.positions) &&
        dept.positions.length > 0
      ) {
        dept.positions.forEach((pos: PositionArray) => {
          const posNode: OrgNode = {
            id: `pos-${dept.id}-${pos.id}`,
            name: pos.name,
            level: 2,
            parent: `dept-${dept.id}`,
          };
          this.allNodes.push(posNode);
        });
      }
    });

    const subDepartments = data.filter(
      (item) => item.parent_id && item.parent_id > 0
    );

    subDepartments.forEach((subDept) => {
      const subDeptNode: OrgNode = {
        id: `dept-${subDept.id}`,
        name: subDept.name,
        level: 1,
        parent: `dept-${subDept.parent_id}`,
      };
      this.allNodes.push(subDeptNode);

      if (
        subDept.positions &&
        Array.isArray(subDept.positions) &&
        subDept.positions.length > 0
      ) {
        subDept.positions.forEach((pos: PositionArray) => {
          const posNode: OrgNode = {
            id: `pos-${subDept.id}-${pos.id}`,
            name: pos.name,
            level: 2,
            parent: `dept-${subDept.id}`,
          };
          this.allNodes.push(posNode);
        });
      }
    });
  }

  private calculateAllPositions(): void {
    // Lọc phòng ban chính (không có parent hoặc parent là CEO)
    const mainDepartments = this.allNodes.filter(
      (n) => n.level === 1 && n.parent === "ceo"
    );
    const positionSpacing = 70;

    const nodeWidth = 140;
    const marginBuffer = 100;
    const minDepartmentSpacing = 110;
    const maxDepartmentSpacing = 250;
    const baseContainerWidth = 1000;

    const outerContainer = document.querySelector(
      ".org-chart-container"
    ) as HTMLElement;
    const viewportWidth = outerContainer?.clientWidth || baseContainerWidth;

    let departmentSpacing = 0;
    let totalWidth = nodeWidth;
    let containerWidth = viewportWidth;

    if (mainDepartments.length > 0) {
      if (mainDepartments.length <= 6) {
        if (mainDepartments.length > 1) {
          departmentSpacing =
            (viewportWidth - 2 * marginBuffer - nodeWidth) /
            (mainDepartments.length - 1);
          departmentSpacing = Math.max(minDepartmentSpacing, departmentSpacing);
          departmentSpacing = Math.min(maxDepartmentSpacing, departmentSpacing);
        }
        totalWidth =
          mainDepartments.length > 1
            ? (mainDepartments.length - 1) * departmentSpacing + nodeWidth
            : nodeWidth;
        containerWidth = Math.max(
          baseContainerWidth,
          totalWidth + 2 * marginBuffer
        );
      } else {
        departmentSpacing = minDepartmentSpacing;
        totalWidth =
          (mainDepartments.length - 1) * departmentSpacing + nodeWidth;
        containerWidth = totalWidth + 2 * marginBuffer;
      }
    }

    this.updateContainerWidth(containerWidth);

    const deptXs: number[] = [];
    let startX: number;

    // Đặt vị trí cho các phòng ban chính
    if (mainDepartments.length > 0) {
      startX = (containerWidth - totalWidth) / 2 + nodeWidth / 2;

      mainDepartments.forEach((dept, index) => {
        const x = startX + index * departmentSpacing;
        this.nodePositions[dept.id] = { x: x, y: 150 };
        deptXs.push(x);
      });
    } else {
      startX = containerWidth / 2;
    }

    // Đặt CEO ở giữa các phòng ban chính
    const ceoX =
      deptXs.length > 0
        ? deptXs.reduce((sum, x) => sum + x, 0) / deptXs.length
        : containerWidth / 2;
    this.nodePositions["ceo"] = { x: ceoX, y: 40 };

    // Xử lý positions và sub-departments cho mỗi phòng ban chính
    mainDepartments.forEach((dept) => {
      const deptPosition = this.nodePositions[dept.id];
      let currentY = deptPosition.y + 70;

      // Lấy tất cả children: positions + sub-departments
      const positions = this.allNodes.filter(
        (node) => node.parent === dept.id && node.level === 2
      );
      const subDepartments = this.allNodes.filter(
        (node) => node.parent === dept.id && node.level === 1
      );

      // Đặt positions trước
      let adjustedPositionSpacing = positionSpacing;
      if (positions.length > 5) {
        adjustedPositionSpacing = Math.max(
          50,
          positionSpacing - (positions.length - 5) * 5
        );
      }

      positions.forEach((position, index) => {
        this.nodePositions[position.id] = {
          x: deptPosition.x,
          y: currentY + index * adjustedPositionSpacing,
        };
      });

      // Cập nhật currentY sau positions
      if (positions.length > 0) {
        currentY += positions.length * adjustedPositionSpacing;
      }

      // Đặt sub-departments bên dưới positions
      subDepartments.forEach((subDept, index) => {
        this.nodePositions[subDept.id] = {
          x: deptPosition.x,
          y: currentY + index * 80,
        };

        // Xử lý positions của sub-department
        const subPositions = this.allNodes.filter(
          (node) => node.parent === subDept.id && node.level === 2
        );

        const subDeptY = currentY + index * 80;
        subPositions.forEach((subPos, subIndex) => {
          this.nodePositions[subPos.id] = {
            x: deptPosition.x,
            y: subDeptY + 70 + subIndex * adjustedPositionSpacing,
          };
        });
      });
      currentY += 20;
    });
  }

  private updateContainerWidth(width: number): void {
    const containers = document.querySelectorAll(
      ".connection-lines, .nodes-container"
    );
    containers.forEach((container) => {
      (container as HTMLElement).style.width = `${width}px`;
    });
  }

  private drawConnections(): void {
    const svg = this.svgRef?.nativeElement;
    if (!svg) return;

    svg.innerHTML = "";

    // 1) Vẽ đường từ CEO tới các phòng ban trực tiếp (parent === "ceo")
    const topLevelDepartments = this.allNodes.filter(
      (n) => n.level === 1 && n.parent === "ceo"
    );

    if (topLevelDepartments.length > 0) {
      const deptXs = topLevelDepartments
        .map((d) => this.nodePositions[d.id]?.x)
        .filter((x) => x !== undefined) as number[];
      if (deptXs.length > 0) {
        const minX = Math.min(...deptXs);
        const maxX = Math.max(...deptXs);
        const horizontalY =
          this.nodePositions[topLevelDepartments[0].id].y - 45;

        // dọc từ CEO xuống thanh ngang
        if (this.nodePositions["ceo"]) {
          this.createLine(
            this.nodePositions["ceo"].x,
            this.nodePositions["ceo"].y + 30,
            this.nodePositions["ceo"].x,
            horizontalY,
            svg
          );
        }

        // thanh ngang nối các phòng ban top-level
        this.createLine(minX, horizontalY, maxX, horizontalY, svg);

        // các nhánh dọc xuống từng phòng ban top-level
        topLevelDepartments.forEach((dept) => {
          if (!this.nodePositions[dept.id]) return;
          this.createLine(
            this.nodePositions[dept.id].x,
            horizontalY,
            this.nodePositions[dept.id].x,
            this.nodePositions[dept.id].y - 30,
            svg
          );
        });
      }
    }

    const allDepartments = this.allNodes.filter((n) => n.level === 1);

    const xOffsetPositions = -65;
    const horizontalLenPositions = 10;
    const xOffsetSubDepts = 105;

    allDepartments.forEach((dept) => {
      const deptPos = this.nodePositions[dept.id];
      if (!deptPos) return;

      // CHILDREN: positions và sub-departments
      const positions = this.allNodes.filter(
        (node) => node.parent === dept.id && node.level === 2
      );
      const subDepartments = this.allNodes.filter(
        (node) => node.parent === dept.id && node.level === 1
      );

      // Vẽ Department -> Positions
      if (positions.length > 0) {
        const posYs = positions
          .map((p) => this.nodePositions[p.id]?.y)
          .filter((y) => y !== undefined) as number[];
        if (posYs.length > 0) {
          const maxYPos = Math.max(...posYs);
          const xLinePos = deptPos.x + xOffsetPositions;

          // đường dọc chính nối từ dept xuống tới thấp nhất của positions
          this.createLine(xLinePos, deptPos.y + 30, xLinePos, maxYPos, svg);

          // vẽ các vạch ngang nhỏ nối tới từng position
          positions.forEach((p) => {
            const pos = this.nodePositions[p.id];
            if (!pos) return;
            const lineEndX = xLinePos + horizontalLenPositions;
            this.createLine(xLinePos, pos.y, lineEndX, pos.y, svg);
          });
        }
      }

      // Vẽ Department -> Sub-departments
      //
      if (subDepartments.length > 0) {
        const subYs = subDepartments
          .map((s) => this.nodePositions[s.id]?.y)
          .filter((y) => y !== undefined) as number[];
        if (subYs.length > 0) {
          const maxYSub = Math.max(...subYs);

          // đường dọc chính cho sub-departments
          this.createLine(
            xOffsetSubDepts,
            deptPos.y + 30,
            xOffsetSubDepts,
            maxYSub - 30,
            svg
          );
        }
      }
    });
  }

  private createLine(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    svg: SVGElement
  ): void {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", x1.toString());
    line.setAttribute("y1", y1.toString());
    line.setAttribute("x2", x2.toString());
    line.setAttribute("y2", y2.toString());
    line.setAttribute("stroke", "#4a5568");
    line.setAttribute("stroke-width", "2");
    svg.appendChild(line);
  }

  getNodeClass(level: number): string {
    return `node ${this.levelColors[level]}`;
  }

  getNodeStyle(nodeId: string): any {
    const position = this.nodePositions[nodeId];
    if (!position) return {};

    return {
      left: `${position.x}px`,
      top: `${position.y}px`,
    };
  }
}
