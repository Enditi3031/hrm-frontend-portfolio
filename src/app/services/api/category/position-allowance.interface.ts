export interface IPositionAllowance {
  lastId?: number;
  id: number;
  hrm_position_id: number;
  position_name: string;
  config_allowance_id: number;
  config_allowance_name: string;
  create_time: string;
}



export interface IPositionAllowanceInsert extends IPositionAllowance {
  config_allowance_ids: number[];
}