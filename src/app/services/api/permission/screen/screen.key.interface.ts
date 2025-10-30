
export interface IGetListScreen {
  id: number;
  key_screen: string;
  name_screen: string;
  unsigned_name_screen: string;
  key_module: string;
  name_module: string;
  unsigned_name_module: string;
  client_tp: string;
  view: string;
  insert: string;
  update: string;
  delete: string;
  import: string;
  export: string;
  create_name: string;
  create_time: string;
  update_name: string;
  update_time: string;
  router_module: string;
  router_screen: string;
  is_only_admin: string;
}
export interface IGetListSearchScreen {
  key_module: string;
  name_module: string;
  unsigned_name_module: string;
  router_module: string;
  list_screen: {
    id: number;
    key_screen: string;
    name_screen: string;
    unsigned_name_screen: string;
    router_screen: string;
  };
}
