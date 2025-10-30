import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { routerList } from "~/app-core/router";
import { IRouter } from "~/utils";

@Component({
  selector: "app-list-module-component",
  templateUrl: "./list-module.component.html",
  styleUrls: ["./list-module.component.scss"],
})
export class ListModuleComponent implements OnInit, OnChanges {
  @Input() permissionLevel: string = "0";
  @Output() output = new EventEmitter<any>();

  keyModule = "all";
  constructor() {}

  public module: IRouter[] = [
    {
      icon: "done_all",
      title: "all",
      link: "/",
      key: "all",
      data: [],
    },
    ...routerList,
  ];

  ngOnInit() {}

  ngOnDestroy(): void {}

  ngOnChanges(changes: SimpleChanges): void {}

  onChangeModule(item: any): void {
    console.log(item);
    this.keyModule = item.key;
    this.output.emit(item);
  }
}
