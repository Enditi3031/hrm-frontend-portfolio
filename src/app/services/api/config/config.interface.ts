import {
  FileBusiness,
  FilePath,
} from "~/utils";

export interface IStage {
  last_id?: number;
  id: number;
  code: string;
  name: string;
  color: string;
  note: string;
  update_time: string;
  update_nm: string;
}

export interface ISmtp {
  last_id: number;
  id: number;
  email: string;
  server: string;
  port: number;
  time_connect: string;
  smtp_method: string;
  password: string;
  note: string;
  smtp_type: string;
  smtp_type_name: string;
}
export interface IApp {
  name: string;
  tax_code: string;
  phone: string;
  email: string;
  address: string;
  title: string;
  description: string;
  logo: string;
  shortcut: string;
  create_userid: string;
  create_time: string;
  update_userid: string;
  update_time: string;
}

export interface IParamInsertFile {
  type: FileBusiness;
  pk_id: number;
  name: string;
  file_path: string;
  extension: string;
  mime: string;
  size: number;
  product_id: number;
  only_one: boolean;
  object_id: number;
  list_pk_id: number[];
  folder: FilePath;
}

export interface IParamInsertStage {
  code: string;
  name: string;
  note: string;
  color: string;
  id?: number;
}
export interface ITemplatePrint {
  last_id: number;
  id: number;
  code: string;
  name: string;
  template_type: "1";
  update_time: string;
  update_nm: string;
  note: string;
  template_type_name: string;
  detail_vi: string;
  detail_en: string;
  detail_jp: string;
  group: string;
}

export interface IParamInsertTemplate {
  code: string;
  name: string;
  detail_vi: string;
  detail_en: string;
  detail_jp: string;
  template_type: string;
  note: string;
  id: number;
  group: string;
}

export interface IParamInsertTypeTask {
  id?: number;
  code: string;
  name: string;
  note: string;
}

export interface ITypeTask {
  lastId?: number;
  id: number;
  code: string;
  name: string;
  note: string;
}

export interface ICustomer {
  id: number;
  code: string;
  name: string;
  tax_code: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  create_userid: number;
  create_time: string;
  update_userid: number;
  update_time: string;
}

export interface IParamInsertCustomer {
  code: string;
  name: string;
  tax_code: string;
  phone: string;
  email: string;
  address: string;
  note: string;
  id: number;
}

export interface IBank{
  id:number;
  last_id?:number;
  code:string;
  name:string;
  short_name:string;
  bin:string;
  logo:string;
  update_userid?: number;
  update_time?: string;
}
export interface IProcessBank{
  id?:number;
  code:string;
  name:string;
  short_name:string;
  bin:string;
  logo:string;
}

export interface IDiscipline{
  lastId?:number;
  id:number;
  discipline_code:string;
  discipline_name: string;
  note:string;
  amount_discipline:number;
  staff_name:string;
  date:string;
}
export interface IProcessDiscipline{
  id?:number;
  discipline_name: string;
  discipline_code:string;
  note:string;
  amount_discipline:number;
}

export interface IAbsent{
  lastId?:number;
  id:number;
  codeAbsent?:string;
  name:string;
  note:string;
  type_absent:string;
  name_type_absent:string;
  last_update_name:string;
  last_update_date:string;
  create_date:string;
}
export interface IProcessAbsent{
  id?:number;
  name:string;
  note:string;
  type_absent:string;
  codeAbsent:string;
}

export interface ISalary{
  lastId?: number;
  id:number;
  code:string;
  name:string;
  note:string;
  min_salary:number;
  max_salary:number;
  last_staff_name?:string;
  last_date:string;
}
export interface IProcessSalary{
  id?:number;
  name:string;
  note:string;
  min_salary:number;
  max_salary:number;
  code:string;
}

export interface IAllowance{
  lastId?: number;
  id:number;
  name:string;
  note:string;
  code:string;
  type_allowance:string;
  deducted_by:string;
  amount:number;
  last_staff_name:string;
  last_date:string;
}

export interface IProcessAllowance{
  id?:number;
  name:string;
  note:string;
  code:string;
  type_allowance:string;
  deducted_by:string;
  amount:number;
}

export interface IDevice{
  lastId?: number;
  id: number;
  name: string;
  ipadd_device: string;
  portno_device: string;
  serial_no: string;
  status_device: string;
  note: string;
  create_date: string;
  create_user_id: string;
  create_user_name: string;
  update_time: string;
  update_user_id: string;
  update_user_name: string;
  account_name: string;
  ipadd_hik: string;
  password?: string;
}
export interface IProcessDevice{
  id?: number;
  ipadd_device: string;
  portno_device: string;
  serial_no: string;
  note: string;
  password: string;
  account: string;
  name: string;
  ipadd_hik: string;
}

  export interface IWorkTimeType {
    lastId?: number;
    id: number;
    nameWorkTimeType: string;
    start_time: string;
    end_time: string;
    note: string;
    salary_coefficient: number;
    start_add:number;
    end_add:number;
    create_date: string;
    create_user_id: string;
    create_user_name: string;
    update_date: string;
    update_user_id: string;
    update_user_name: string;
  }
export interface IProcessWorkTimeType{
  id?: number;
  nameWorkTimeType: string;
  start_time: string;
  end_time: string;
  start_add:number;
  end_add:number;
  note: string;
  salary_coefficient: number;
  //work_time?: any[];
}


export interface IWorkTime {
  lastId?: number;
  id: number;
  title: string;
  start_time: string;
  end_time: string;
  note: string;
  create_user_id: string;
  create_user_name: string;
  create_date: string;
  work_time_type_id:number;
  update_date: string;
  update_user_id: string;
  update_user_name: string;
}
export interface IProcessWorkTime{
  id?: number;
  title: string;
  start_time: string;
  end_time: string;
  note: string;
  work_time_type_id: number;
}
export interface ICalendarWorkShift{
  lastId?:number;
  id:number;
  date_work:string;
  start_time:string;
  end_time:string;
  name_worktime_type:string;
  salary_coefficient:number;
  note:string;
  staff_id:number;
  staff_name:string;
  status:string;
  status_name:string;
  create_user_id:number;
  create_user_name:string;
  create_date:string;
  update_user_id:number;
  update_user_name:string;
  update_date:string;
}
export interface IProcessCalendarWorkShift{
  id?:number;
  date_work:string;
  calendar_worktime_type_id:number;
  note:string;
}
export interface IDayOffWeek{
  lastId?:number;
  id:number;
  day_of_week:number;
  hours_off:number;
  note:string;
  colors:string;
  start_date:string;
  end_date:string;
  create_user_id:number;
  create_user_name:string;
  create_date:string;
  update_user_id:number;
  update_user_name:string;
  update_date:string;
}
export interface IProcessDayOffWeek{
  id?:number;
  day_of_week:number;
  hours_off:number;
  effective_date:string;
  expiration_date:string;
  note:string;
  colors:string;
}

export interface IContract{
  lastId?:number;
  id:number;
  codeContract:string;
  name:string;
  note?:string;
  type_contract?:string;
  month_value?:number;
  update_name?:string;
  update_date?:string;
}
export interface IProcessContract{
  id?:number;
  name:string;
  note:string;
  type_contract:string;
  month_value:number;
  codeContract:string;
}
export interface ICalendar{
  lastId:number;
  id:number;
  date_off:string;
  hours_off:number;
  note:string;
  colors:string;
  create_user_id:number;
  create_user_name:string;
  create_date:string;
  type:string;
  list_work_shift_id:number[];
  update_date:string;
  update_user_id:number;
  update_user_name:string;
}
export interface IListWorkShift{
  id:number;
  note:string;
  date_work:string;
  name_work_time_type:string;
  start_time:string;
  end_time:string;
  staff_id:number;
  staff_name:string;
  break_time_id:number;
  break_time_name:string;
  status:string;
  status_name:string;
  start_break_time:string;
  end_break_time:string;
  note_break_time:string;

}
export interface ICalendarGetById{
  rows:ICalendar[];
  list_work_shift:IListWorkShift[];
}

export interface IProcessCalendar{
  id?:number;
  date_off:string;
  hours_off:number;
  note:string;
  colors:string;
  list_work_shift: string;
}

export interface IInsurance{
  lastId?:number;
  id:number;
  code_insurance:string;
  name_insurance:string;
  percent_employee?:number;
  percent_company?:number;
  effective_date?:string;
  note?:string;
  create_time?:string;
}
export interface IProcessInsurance{
  id?:number;
  code_insurance:string;
  name_insurance:string;
  percent_employee:number;
  percent_company:number;
  effective_date:string;
  note:string;
}

export interface ITaxDeduction{
  lastId?:number;
  id:number;
  regulation_ref:string;
  deducted_type:string;
  deducted_name:string;
  amount:number;
  effective_date:string;
  expired_date:string;
  note:string;
  user_create:string;
  date_create:string;
}
export interface IProcessTaxDeduction{
  id?:number;
  regulation_ref:string;
  deducted_type:string;
  amount:number;
  effective_date:string;
  note:string
  expired_date?:string;
}

export interface ITaxPersional{
  lastId?: number;
  id:number;
  regulation_ref:string;
  tier_no:string;
  min_income:number;
  max_income:number;
  tax_rate:number;
  quick_deduction:number;
  effective_date:string;
  expired_date:string;
  user_create:string;
  date_create:string;
}
export interface IProcessTaxPersional{
  id?:number;
  regulation_ref:string;
  tier_no:string;
  min_income:number;
  max_income:number;
  tax_rate:number;
  quick_deduction:number;
  effective_date:string;
  expired_date?:string;
}

export interface IGetListStaffByWorkTime{
  lastId?:number;
  id:number;
  start_time:string;
  end_time:string;
  name_worktime:string;
  salary_coefficient:number;
  note:string;
  staff_id:number;
  staff_name:string;
  staff_email:string;
  staff_phone:string;
  create_user_id:number;
  create_user_name:string;
  create_date:string;
  update_date:string;
  update_user_id:number;
  update_user_name:string;
}