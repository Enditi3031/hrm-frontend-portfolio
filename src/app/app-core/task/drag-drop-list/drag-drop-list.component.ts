import { Component, Input, Output, EventEmitter } from "@angular/core";
import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  moveItemInArray,
} from "@angular/cdk/drag-drop";

import * as moment from "moment";
import { IProcessor } from "~/services/api/config/config-processor/config-processor.type";
import { IStepProcess } from "~/services/api/config/config-process-step/config-processor.type";
import { IDataSearch } from "~/component/component-search";
import { IStaff } from "~/services/api/hrm";
import { IStepTask } from "~/services/api/task/task-step";

@Component({
  selector: "app-drag-drop-list",
  templateUrl: "./drag-drop-list.component.html",
  styleUrls: ["./drag-drop-list.component.scss"],
})
export class DragDropListComponent {
  @Input() list_step: IStepTask[] = []

  @Output() itemsChange = new EventEmitter<IStepTask[]>();
  @Output() e_select_step = new EventEmitter<IStepProcess>();
  

  onChangeStep(item:IDataSearch<IStepProcess>):void{
    if(!item.value) return;
    this.e_select_step.emit(item.item)
  }

  onChangeStaff(event:IDataSearch<IStaff>, index:number):void{
    this.itemsChange.emit(this.list_step.map((item,i)=>{
      if(i!=index) return item;
      return {
        ...item,
        staff_id:event.value,
        staff_code:event.code,
        staff_name:event.name
      }
    }));
  }

  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.list_step, event.previousIndex, event.currentIndex);
    this.itemsChange.emit(this.list_step);
  }
  
  trackByFn(index: number, item: string): string {
    return item;
  }

  onAddNewTask() {
    // this.items.push({
    //   id: 0,
    //   process_step_id: 0,
    //   task_id: 0,
    //   task_step: "",
    //   admin_name: "",
    //   create_time: moment().format("YYYY-MM-DD HH:mm:ss"),
    //   update_userid: 0,
    //   update_time: moment().format("YYYY-MM-DD HH:mm:ss"),
    //   tb_config_process_step_code: "",
    //   tb_config_process_step_name: "",
    //   task_master_code: "",
    //   task_master_name: "",
    //   nameTask: "",
    //   nameUser: "",
    //   status: 3,
    //   isNew: true,
    // } as ITaskProcess);
  }
  getStatusClass(status: string | undefined | null): string {
    if (!status) return "";
    switch (status.toString()) {
      case "1":
        return "status-done";
      case "2":
        return "status-in-progress";
      case "3":
        return "status-pending";
      default:
        return "";
    }
  }
}
