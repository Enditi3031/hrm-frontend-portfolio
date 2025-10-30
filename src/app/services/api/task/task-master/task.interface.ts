import { IFile } from "../../param.interface";

export interface ITask {
  lastId?: number;
  id?: number;

  code: string;
  name: string;
  project_id: number;
  project_code: string;
  project_name: string;

  tb_config_process_procedure_id: number;
  tb_type_task_id: number;
  type_task_code: string;
  type_task_name: string;
  status: string;

  note: string;
  create_userid: number;
  create_time: string;
  update_userid: number;
  update_time: string;

  del_flag: boolean;
  hrm_staff_id: number;
  admin_account_staff_code: string;
  admin_account_staff_name: string;
  solution: string;

  process_step_id: number;
  reason?: string;
  files?: IFile[];
  tb_config_process_step_id?: number;
  tb_config_processor_code: string;
  tb_config_processor_name: string;

  tb_config_process_step_code: string;
  tb_config_process_step_name: string;

  start_date?: string;
  expected_date?: string;

  status_content?: string;
  task_master_id?: number;
  task_master_code?: string;
  task_master_name?: string;

  create_users_name?: string;
  update_users_name?: string;
  numberOfSubTasks?: number;

  leader_staff_id?: number;
  isEdit?: boolean;
}

export interface IParamGetListTaskMaster {
  lastId: number;
  status: [];
  start_date: string;
  end_date: string;
  key_search: string;
  department_id: number;
  project_id: number;
  process_step_id?: number;
}

export interface IParamInsertTaskMaster {
  code: string;
  name: string;
  project_id: number;
  tb_config_process_procedure_id: number;
  tb_type_task_id: number;
  note: string;
  hrm_staff_id: number;
  solution: string;
  task_master_id: number;
  process_step_id: number;
  start_date: string;
  expected_date: string;
  id:number;
}

