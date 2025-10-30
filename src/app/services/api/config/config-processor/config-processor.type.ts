export interface IProcessor {
  id: number;
  code: string;
  name: string;
  note: string;
  static: string;
  update_time: string;
  update_nm: string;
}

// region IParamInsert
export interface IParamInsertProcessor {
  note: string;
  code: string;
  name: string;
  id:number;
}