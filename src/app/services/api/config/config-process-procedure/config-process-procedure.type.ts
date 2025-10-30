export interface IParamInsertStepProcessor{
  processor_id:number;
  list:{
    step_id:number;
    department_id:number;
    step_processor_id:number;
  }[],
  deletes:number[]
}