export interface IGetListConfigScreen {
  id: number;
  code: string;
  name: string;
  create_name: string;
  create_time: string;
  update_name: string;
  update_time: string;
}

export interface IParamGetListConfigScreen {
  lastId: string;
  keySearch: string;
}

export interface IConfigScreen {
  lastId: string;
  id: number;
  code: string;
  name: string;
  static: string;
  note: string;
  create_name: string;
  create_time: string;
  update_time: string;
  update_usernm: string;
}

export interface IParamInsertConfigScreen {
  code: string;
  name: string;
  note: string;
}


export interface IParamInsertConfigScreenBrain {
  screen_id: number;
  department_id: number;
  //checked: number;
}

export interface IConfigScreenBrain {
  lastId: string;
  id: number;
  screen_id: string;
  department_id: string;
  create_name: string;
  create_time: string;
  update_time: string;
  update_usernm: string;
  //checked: string;
}