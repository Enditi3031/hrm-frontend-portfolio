import { IStaff } from "../hrm";

export interface IParamGetListProject {
  lastId?: string;
  keySearch?: string;
}

export interface IStaffProject extends IStaff{
  staff_project_id:number;
  project_id:number;
  project_code:string;
  project_name:string;
  leader_id:number;
}

export interface IProject {
  id: number;
  name: string;
  code: string;
  stage_id: number;

  stage_code: string;
  stage_name: string;
  stage_color:string;
  status: string;
  status_content: string;
  note: string;
  create_userid: number;
  create_time: string;
  update_userid: number;
  update_time: string;

  customer_id: number;
  type: string;
  type_content: string;
  customer_code: string;
  customer_name: string;
  leader_id:number;
  leader_code:string;
  leader_name:string;
}

export interface IParamInsertProject{
  code:string;
  name:string;
  note:string;
  stage_id:number,
  status:string,
  type: string;
  customer_id:number;
  leader_id:number;
  id:number;
}

export enum Stage_Project{
  NONE = '0',
  DEV = '1',
  UAT ='2',
  PROD ='3',
  MAINTAIN = '4',
  STOP = '5'
}