export interface IGetListGroupScreen {
  id: number;
  key_screen: string;
  name_screen: string;
  unsigned_name_screen: string;
  key_module: string;
  name_module: string;
  unsigned_name_module: string;
  client_tp: string;
  view: "0" | "1" | "2";
  insert: "0" | "1" | "2";
  update: "0" | "1" | "2";
  delete: "0" | "1" | "2";
  import: "0" | "1" | "2";
  export: "0" | "1" | "2";
  router_module: string;
  router_screen: string;
}
export interface IGetListSearchScreen {
  id: number;
  biz: string;
  object: string;
  function: string;
  action_type: string;
  check_permission: string;
  create_name: string;
  create_time: string;
  update_name: string;
  update_time: string;
}
export interface IGetListByGroupAndScreen {
  id: number;
  name: string;
  code: string;
  arr_screen_pms: {
    key_screen: string;
    name_screen: string;
    key_module: string;
    name_module: string;
    view: string;
    insert: string;
    update: string;
    delete: string;
    import: string;
    export: string;
  }[];
  status: "0" | "1";
}
