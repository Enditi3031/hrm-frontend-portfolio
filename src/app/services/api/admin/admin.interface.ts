export interface IPermissionGroup {
  last_id?: number;
  id: number;
  code: string;
  name: string;
  note: string;
  update_time: string;
  update_usernm: string;
}

export interface IUserApplication {
  user_id: number;
  user_nm: string;
  name: string;
  email: string;
  phone: string;
  block: string;
  token: string;
  employee_id: number;
  employee_code: string;
  employee_name: string;
  screen?: IPermissions[];
}

export interface IPermission {
  permission: string[][];
  module: string[];
  screen: string[];
}

export interface IAccount {
  last_id: number;
  id: number;
  name: string;
  username: string;
  block: string;
  block_content: string;
  phone: string;
  update_time: string;
  update_usernm: string;
  staff_id: number;
  staff_name: string;
  staff_code: string;
}
export interface IAccountPms {
  id: number;
  staff_id: number;
  name: any;
  user_nm: any;
  staff_name: any;
  staff_code: any;
  department_name: any;
  position_name: any;
  team_name: any;
  avatar: any;
  email: any;
  phone: any;
  address: any;
  gender: any;
  permission_level: string;
}

export interface IPermissions {
  key_module: string;
  key_name: string;
  list_screen: {
    client_tp: "04";
    delete: boolean;
    export: boolean;
    import: boolean;
    insert: boolean;
    key_module: string;
    key_screen: string;
    name_module: string;
    router_module: string;
    router_screen: string;
    unsigned_name_module: string;
    unsigned_name_screen: string;
    update: boolean;
    view: boolean;
  }[];
}
