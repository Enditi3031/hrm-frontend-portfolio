// region IParamInsertInventory
export interface IParamProcessScreenGroup {
  screen_id: number;
  group_id: number;
  view: "0" | "1";
  insert: "0" | "1";
  update: "0" | "1";
  delete: "0" | "1";
  import: "0" | "1";
  export: "0" | "1";
}

export interface IParamGetListScreenGroup {
  last_id: number;
  key_search: string;
  group_id: number;
  module: string;
}

export interface IParamGetListByScreenAndGroup {
  key_search: string;
  module: string;
  user_id: number;
}
