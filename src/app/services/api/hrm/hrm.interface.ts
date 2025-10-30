import { FormControl } from "@angular/forms";
import { B } from "~/utils";
export interface IStaff {
  last_id?: number;

  id: number;
  code: string;
  name: string;
  email: string;
  phone: string;
  idNo: string;
  idNoIssuedDate: string;
  idNoPlace: string;
  birthday: string;
  gender: string;
  avatar: string;
  address: string;
  note: string;
  startWorkingDate: string;
  actualWorkingDate: string;
  departmentId: number;
  departmentCode: string;
  departmentName: string;
  positionId: number;
  positionCode: string;
  positionName: string;
  accountBank: string;
  numberBank: string;
  brandBank: string;
  bankId: number;
  bankCode: string;
  bankShortName: string;
  face_img: string;
  updateName: string;
  updateDate: string;
}

export interface ITeam {
  lastId?: number;
  id: number;
  code: string;
  name: string;
  update_time?: string;
  update_usernm?: string;
  department_id: number;
  department_code?: string;
  department_name?: string;
}

export interface IPosition {
  last_id?: number;
  id: number;
  code: string;
  name: string;
  parent_id: number;
  parent_name?: string;
  last_update_user: string;
  update_time: string;
}

export interface IPositionInsert extends IPosition {
  config_allowance_ids: number[];
}

export interface IDepartment {
  id: number;
  last_id?: number;
  code: string;
  name: string;
  parent_id: string;
  parent_name?: string;
  last_update_username: string;
  update_time: string;
}

export interface IDepartmentPositions {
  id: number;
  name: string;
  parent_id: number;
  parent_name?: string;

  positions: PositionArray[];
  positionsDisplay?: string;
}

export interface PositionArray {
  id: number;
  name: string;
  parent_id: number;
  level: number;
}

export interface OrgNode {
  id: string;
  name: string;
  level: number;
  parent?: string;
}

export interface NodePosition {
  x: number;
  y: number;
}

export interface LegendItem {
  level: number;
  label: string;
  colorClass: string;
}

export interface IWorktimeType {
  lastId?: number;
  id: number;
  code: string;
  name: string;
  type: string;
  note?: string;
}

export interface IWorktimeNorm {
  lastId?: number;
  id: number;
  code: string;
  name: string;
  type: B;
  value: number;
  note?: string;
  math?: string;
  static?: string;
  fmValue?: FormControl;
}

export interface IWorktimeTarget {
  lastId?: string;
  id: number;
  number_year?: number;
  number_year_value?: number;
  t_target?: number;
  t_norm?: number;
  effective_date?: string;
  expired_date?: string;
  note?: string;
  update_time?: string;
  update_usernm?: string;
  staff_id: number;
  staff_code: string;
  staff_name: string;
  status?: string;
  status_content?: string;

  number_year_new?: number;
  number_year_value_new?: number;
}

export interface IParamGetListStaff {
  lastId: number;
  keySearch: string;
  departmentId: number;
  positionId: number;
  teamId: number;
}

export interface IParamGetListStaffByGroupPms {
  lastId: number;
  keySearch: string;
  groupId: number;
  type: string;
}

export interface INumberYear {
  last_id?: number;
  id: number;
  code: string;
  name: string;
  number_year: number;
  coefficient: number;
  effective_date: string;
  note: string;
  update_time: string;
  update_usernm: string;
}
export interface IFromNumberYear {
  code: string;
  name: string;
  coefficient: number;
  number_year: number;
  effective_date: string;
  note: string;
  id?: number;
}

export interface IParamInsertStaff<N, S> {
  //securityCode: S;
  code?: S;
  name: S;
  email: S;
  phone: S;
  idNo: S;
  idNoIssuedDate: S;
  idNoPlace: S;
  birthday: S;
  gender: S;
  avatar: S;
  address: S;
  note: S;
  startWorkingDate: S;
  actualWorkingDate: S;
  department_id: N;
  position_id: N;
  accountBank: S;
  numberBank: S;
  brandBank: S;
  bankId: N;
  face_img: S;
}

export interface IParamUpdateStaff<N, S> extends IParamInsertStaff<N, S> {
  id: N;
}
export interface IHrmAbsent {
  lastId?: number;
  id: number;
  id_config_absent: number;
  name_config_absent: string;
  note: string;
  day_absent: number;
  hrm_staff_id: number;
  hrm_staff_name: string;
  hrm_staff_email: string;
  hrm_staff_phone: string;
  department_name: string;
  department_id: number;
  position_name: string;
  position_id: number;
  status_id: string;
  status_name: string;
  note_defuse: string;
  createUserId: number;
  createDate: string;
  updateUserId: number;
  updateDate: string;
  datestart_off: string;
  type_absent: string;
  type_absent_name?:string;
  deduct_flags:string;

}
export interface IHrmProcessAbsent {
  id?: number;
  config_absent_id: number;
  note: string;
  day_absent: number;
  hrm_staff_id: number;
  status?: string;
  note_refuse?: string;
  datestart_off?: string;
  type_absent?: string;
  deduct_flags?:string;
}

export interface IHrmLeaveBalance {
  lastId?: number;
  id: number;
  hrm_staff_id: number;
  hrm_staff_code: string;
  hrm_staff_name: string;
  department_code: string;
  department_name: string;
  position_code: string;
  position_name: string;
  date: string;
  total_days: number;
  used_days: number;
  remaining_days: number;
  carry_forward_days: number;
  created_by: string;
  created_at: string;
  updated_by: string;
  updated_at: string;
}

export interface IHrmProcessLeaveBalance {
  id?: number;
  hrm_staff_id: number;
  date: string;
  total_days: number;
  used_days: number;
  remaining_days: number;
  carry_forward_days: number;
}
export interface IHrmSocialInsurance {
  lastId?: number;
  id: number;
  id_config_insurance: number;
  name_config_insurance: string;
  staff_id: number;
  staff_name: string;
  staff_email: string;
  staff_phone: string;
  deparment_code: string;
  deparment_name: string;
  position_code: string;
  position_name: string;
  start_date: string;
  end_date: string;
  amount: number;
  note: string;
}
export interface IProcessHrmSocialInsurance {
  id?: number;
  hrm_staff_id: number;
  config_insurance_id: number;
  start_date: string;
  end_date: string;
  amount: string;
  note: string;
}
export interface IHrmSalary{
  lastId?:number;
  id:number;
  name:string;
  note:string;
  id_config_salary:number;
  name_config_salary:string;
  note_config_salary:string;
  //salary:number;
  staff_id:number;
  staff_code:string;
  staff_name:string;
  staff_email:string;
  staff_phone:string;
  actual_salary:number;
  time_start:string;
  time_end:string;
  department_code:string;
  department_name:string;
  position_code:string;
  position_name:string;
}
export interface IProcessHrmSalary {
  id?: number;
  name: string;
  note: string;
  config_scale_salary_id: number;
  hrm_staff_id: number;
  actual_salary: number;
  start_time: string;
  end_time: string;
}

export interface IWorkHistory {
  lastId: number;
  id: number;
  staff_id: number;
  staff_name: string;
  staff_email: string;
  staff_phone: string;
  department_code: string;
  department_name: string;
  position_code: string;
  position_name: string;
  start_date: string;
  end_date: string;
  note: string;
}

export interface IProcessWorkHistory {
  id?: number;
  staff_id: number;
  start_date: string;
  end_date: string;
  note: string;
}

export interface IDependents{
  lastId?:number;
  id:number;
  name_depentents:string;
  relation_staff:string;
  staff_id:number;
  staff_name:string;
  staff_email:string;
  staff_phone:string;
  department_code:string;
  department_name:string;
  position_code:string;
  position_name:string;
  tax_deduction:string;
  tax_deduction_name:string;
  //tax_percentage:number;
  create_name:string;
  create_date:string;
  update_name:string;
  update_date:string;
}
export interface IProcessDependents{
  id?:number;
  name_depentents:string;
  relation_staff:string;
  staff_id:number;
  tax_deduction:string;
}

export interface ICertificate {
  last_id?: number;
  id: number;
  certificate_name: string;
  issuer?: string;
  note?: string;

  hrm_staff_id: number;
  staff_code: string;
  staff_name: string;

  department_code?: string;
  department_name?: string;

  position_code?: string;
  position_name?: string;

  tb_file_id?: number;

  created_by: string;
  created_at: string;
  updated_by?: string;
  updated_at?: string;
}

export interface IHrmDiscipline {
  lastId?: number;
  id: number;
  hrm_staff_id: number;
  hrm_staff_name: string;
  hrm_staff_email: string;
  config_discipline_id: number;
  config_discipline_name: string;
  config_discipline_note: string;
  amount_discipline: number;
  reason: string;
  decision_no: number;
  decision_date: string;
  effective_date: string;
  signer: string;
  note: string;
  actual_amount: number;
  status_id: string;
  status_name: string;
  del_flag: string;
  create_userid: number;
  create_time: string;
  update_userid: number;
  update_time: string;
  position_code: string;
  position_name: string;
  department_code: string;
  department_name: string;
}

export interface IHrmProcessDiscipline {
  id?: number;
  hrm_staff_id: number;
  config_discipline_id: number;
  reason: string;
  decision_no: string;
  decision_date: string; //yyyy-mm-dd
  effective_date: string; //yyyy-mm-dd
  signer: string;
  note: string;
  actual_amount: number;
  status: string;
}

export interface IHrmPromotionHistory {
  lastId?: number;
  id: number;
  hrm_staff_id: number;
  hrm_staff_code: string;
  hrm_staff_name: string;
  department_code: string;
  department_name: string;
  position_code: string;
  position_name: string;
  promotion_date: string;
  old_position: string;
  new_position: string;
  promotion_type: string;
  note: string;
  create_userid: number;
  create_time: string;
  update_userid: number;
  update_time: string;
}

export interface IHrmProcessPromotionHistory {
  id?: number;
  hrm_staff_id: number;
  promotion_date: string;
  old_position: string;
  new_position: string;
  promotion_type: string;
  note: string;
}

export interface IHrmSalaryAdvance{
  lastId?:number;
  id:number;
  hrm_staff_id:number;
  hrm_staff_name:string;
  hrm_staff_email:string;
  hrm_staff_phone:string;
  advance_amount:number;
  request_date:string;
  payment_date:string;
  payment_status:string;
  payment_content:string;
  invoice_code:string;
  note:string;
  createUserId:number;
  createDate:string;
  updateUserId:number;
  updateDate:string;
}

export interface IHrmProcessSalaryAdvance{
  id?:number;
  hrm_staff_id:number;
  advance_amount:number;
  request_date:string;
  payment_status:string;  
  payment_date:string;
  invoice_code:string;
  note?:string;
}
export interface IHrmContract {
  lastId?: number;
  id: number;
  code_contract: string;
  config_contract_id: number;
  config_contract_name: string;
  config_contract_type: string;
  month_value: number;
  time_start_contract: string;
  time_end_contract: string;
  staff_id: number;
  staff_code: string;
  staff_name: string;
  staff_email: string;
  staff_phone: string;
  time_start: string;
  time_end: string;
  department_code: string;
  department_name: string;
  position_code: string;
  position_name: string;
}
export interface IHrmProcessContract {
  id?: number;
  code_contract: string;
  config_contract_id: number;
  time: string;
  start_time: string;
  staff_id: number;
}
export interface IHrmSalaryDetail{
  lastId:number;
  id:number;
  hrm_salary_history_id:number;
  type_detail_code: string;
  type_detail_content:string;
  category:string;
  amount:number;
  note:string;
  create_user:string;
  create_date:string;
  update_user:string;
  update_date:string;
}
export interface IProcessSalaryDetail{
  id?:number;
  hrm_salary_history_id:number;
  type:string;
  category:string;
  amount:number;
  note:string
}