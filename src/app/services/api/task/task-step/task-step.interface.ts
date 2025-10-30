import { IStepProcess } from "../../config/config-process-step/config-processor.type";

export interface IStepTask extends IStepProcess {
  task_step_id: number;
  task_id: number;
  task_code: string;
  task_name: string;

  staff_id: number;
  staff_code: string;
  staff_name: string;
  index: number;

  status?: StatusStep;
  status_content?:string;
}

export enum StatusStep{
  INIT = '0',
  DEV = '1',
  DONE = '2'
}

export const StatusStepColor = [
  'alert-light',
  'alert-warning',
  'alert-success'
]

export interface IParamInsertTaskProcess {
  process_step_id: number;
  task_id: number;
  index: number;
  staff_id: number;
  id?: number;
}

export interface IParamGetListTaskProcess {
  last_id: number;
  task_id: number;
}

export interface IParamChangeNextStep {
  id: number;
  solution: string;
  hrm_staff_id: number;
  process_step_id: number;
  status_task: string;
}

export interface IParamProcessTaskStep {
  task_id: number;
  list: {
    staff_id: number;
    step_id: number;
    task_step_id: number;
  }[];
  deletes: number[];
  type: '0' |'1'; // 1: save, 0: save and start
}