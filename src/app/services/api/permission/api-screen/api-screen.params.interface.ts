// region IParamInsertInventory
export interface IParamInsertScreenApi {
  screen_id: number;
  api_id: number;
  check_permission: string;
}

export interface IParamUpdateScreenApi extends IParamInsertScreenApi {
  id: number;
}

export interface IParamChangePermissionScreenApi {
  id: number;
  check_permission: string;
}
export interface IParamGetListScreenApi {
  screen_id: number;
  last_id: number;
  key_search: string;
}
