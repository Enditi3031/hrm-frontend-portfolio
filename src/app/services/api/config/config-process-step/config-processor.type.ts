// region IParamInsert
export interface IParamInsertStepProcess {
  note: string;
  code: string;
  name: string;
  id: number;
  department_id:number;
}


export interface IStepProcess{
  id: number;
  code: string;
  name: string;
  note?: string;
  static?: string;
  create_time?: string;
  create_nm?: string;
  update_time: string;
  update_nm: string;
  step_processor_id?: number;
  processor_id?: number; 
  department_id:number;
  department_code:string;
  department_name:string;
}