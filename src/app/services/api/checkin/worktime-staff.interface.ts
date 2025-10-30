export interface IWorktimeStaff {
  last_id: number;
  id: number;
  hrm_staff_id: number;
  staff_code?: string;
  staff_name?: string;
  work_date?: string;
  tb_calendar_work_shift_id: number;
  shift_name: string;
  time_start?: string;
  time_end?: string;
  check_in_time: string;
  check_out_time: string;
  effective_date?: string;
  time_start_mod: string;
  check_in_device_ip?: string;
  reason_start_mod: string;
  time_end_mod: string;
  check_out_device_ip?: string;
  reason_end_mod: string;
  confirmation_status: string;
  status_display?: string;
  note?: string;
  updated_by_id?: number;
  updated_by_name?: string;
  updated_at?: string;
  [key: string]: any;
}

// Interface cho từng worktime item trong array o_4
export interface IWorktimeItem {
  worktime_id: number;
  effective_date: string;
  tb_calendar_work_shift_id: number;
  name_work_shift: string;
  time_start?: string;
  time_end?: string;
  time_start_mod?: string;
  reason_start_mod?: string;
  time_end_mod?: string;
  reason_end_mod?: string;
  is_accepted: string;
  id: number;
  content: WorkStatus;
  note?: string;
}


export interface IWorktimeStaffWithList {
  last_id: number;
  id: number;
  staff_name: string;
  staff_code: string;
  worktime_list: IWorktimeItem[];
}

export enum WorkStatus {
  Work = "0",
  DayOff = "1",
  UserOff = "2",
}
