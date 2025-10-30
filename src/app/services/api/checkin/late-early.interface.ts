export interface ILateEarlyRequest {
  last_id?: number;
  id: number;
  hrm_staff_id: number;
  staff_name: string;
  tb_calendar_work_shift_id: number;
  shift_note: string;
  reason_mod: string;
  status: number;
  status_text: string;
  note: string;
  request_type: string;
  time: number;
  effective_date: string;
  created_by: string;
  created_at: string;
  updated_by: string;
  updated_at: string;
}
