// region IParamInsertInventory
export interface IParamProcessUserGroup {
  user_id: number;
  group_id: number;
  status: "0" | "1";
}
export interface IParamInsertUserGroup {
  group_id: number;
  arr_user: number[];
}
export interface IParamGetListUserGroup {
  last_id: number;
  key_search: string;
  group_id: number;
  module: string;
}

export interface IParamGetListByUserAndGroup {
  key_search: string;
  module: string;
  user_id: number;
}
