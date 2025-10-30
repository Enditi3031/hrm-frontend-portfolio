export interface IHistoryTask {
  id: number;
  project_id: number;
  project_name: string;
  project_code: string;
  task_id: number;
  task_name: string;
  task_code: string;
  task_master_id: number;
  task_master_name: string;
  task_master_code: string;
  processor_id: number;
  process_step_id: number;
  process_step_name: string;
  process_step_code: string;
  staff_id: number;
  staff_name: string;
  staff_code: string;
  assignee_staff_id: number;
  assignee_staff_name: string;
  assignee_staff_code: string;
  date_start: string;
  date_end: string;
  status: number;
  task_type_name: string;
  task_step_json: string;
  note: string;
  reason: string;
  task_type_code: string;
  task_type_id: number;
  process_step_assignee_id: number;
  process_step_assignee_code: string;
  process_step_assignee_name: string;
  status_assignee: number;
  create_user_name: string;
  create_user_fullname: string;
}

export interface IParamGetListTaskHistory {
  last_id: number;
  key_search: string;
  task_id: number;
}
