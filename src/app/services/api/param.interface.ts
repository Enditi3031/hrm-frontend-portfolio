import { Validators } from "@angular/forms";
import { FileBusiness, FilePath } from "~/utils";

export interface IOResult<T> {
  client_seq: number;
  proc_code: string;
  proc_data: { rows: T; rowTotal: number };
  proc_message: string;
  proc_status: "0" | "1";
}

export interface IRequestInfo {
  input_param: [];
  proc_stat: number;
  req_funct: string;
  res_succ: boolean;
  timeout_key: string;
}

export interface IResponse<T> {
  requestInfo: IRequestInfo;
  result: IOResult<IDataResponse[]>;
  data?: T;
  rowTotal?: number;
  lastId?: number;
  timeout?: boolean;
}
export interface IParamGetListByStaff {
  lastId?: number;
  keySearch?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  id?: number;
}
export interface IParamGetList {
  hrm_position_id?: number;
  lastId: number;
  keySearch: string;
  start_date?: string;
  end_date?: string;
  lastTime?: number;
  status?: string;
  includePositions?: boolean;
  id?: number;
}
export interface IParamGetListCalendar {
  // month?: string;
  lastId: number;
  keySearch: string;
  start_date?: string;
  end_date?: string;
  month?: number;
  year?: number;
}
export interface IParamGetListByGroup extends IParamGetList {
  group_id: number;
  status: string;
}
export interface IParamGetListDate extends IParamGetList {
  date_start: string;
  date_end: string;
}
export interface IParamGetListStatusExport extends IParamGetList {
  date_start: string;
  date_end: string;
  status: string;
}

export interface IParamGetListDateStatus extends IParamGetListDate {
  ////status: string | number;
}

export interface IParamGetListDateStatuses extends IParamGetListDate {
  list_status: (string | number)[];
}

export interface IFile {
  id: number;
  name: string;
  file_path: string;
  type: FileBusiness;
  extension: string;
  mime: string;
  size: number;
  path: FilePath;
  localUrl?: string;
  file?: IFile;
}

export interface IInputSelectData {
  value: string | number;
  name: string;
}

export type F<T> = {
  [K in keyof T]?: (T[K] | Validators[])[];
};
export interface IDataResponse {
  o_1: any;
  o_2: any;
  o_3: any;
  o_4: any;
  o_5: any;
  o_6: any;
  o_7: any;
  o_8: any;
  o_9: any;
  o_10: any;
  o_11: any;
  o_12: any;
  o_13: any;
  o_14: any;
  o_15: any;
  o_16: any;
  o_17: any;
  o_18: any;
  o_19: any;
  o_20: any;
  o_21: any;
  o_22: any;
  o_23: any;
  o_24: any;
  o_25: any;
  o_26: any;
  o_27: any;
  o_28: any;
  o_29: any;
  o_30: any;
  o_31: any;
  o_32: any;
  o_33: any;
  o_34: any;
  o_35: any;
  o_36: any;
  o_37: any;
  o_38: any;
  o_39: any;
  o_40: any;
  o_41: any;
  o_42: any;
  o_43: any;
  o_44: any;
  o_45: any;
  o_46: any;
  o_47: any;
  o_48: any;
  o_49: any;
  o_50: any;
  o_51: any;
  o_52: any;
  o_53: any;
  o_54: any;
  o_55: any;
  o_56: any;
  o_57: any;
  o_58: any;
  o_59: any;
  o_60: any;
  o_61: any;
  o_62: any;
  o_63: any;
  o_64: any;
  o_65: any;
  o_66: any;
  o_67: any;
  o_68: any;
  o_69: any;
  o_70: any;
  o_71: any;
  o_72: any;
  o_73: any;
  o_74: any;
  o_75: any;
  o_76: any;
  o_77: any;
  o_78: any;
  o_79: any;
  o_80: any;
  o_81: any;
  o_82: any;
  o_83: any;
  o_84: any;
  o_85: any;
  o_86: any;
  o_87: any;
  o_88: any;
  o_89: any;
  o_90: any;
  o_91: any;
  o_92: any;
  o_93: any;
  o_94: any;
  o_95: any;
  o_96: any;
  o_97: any;
  o_98: any;
  o_99: any;
  o_100: any;
  o_101: any;
  o_102: any;
  o_103: any;
  o_104: any;
  o_105: any;
  o_106: any;
  o_107: any;
  o_108: any;
  o_109: any;
  o_110: any;
  o_111: any;
  o_112: any;
  o_113: any;
  o_114: any;
  o_115: any;
  o_116: any;
  o_117: any;
  o_118: any;
  o_119: any;
  o_120: any;
}

export interface IParamGetListReportRevenueCustomer {
  lastId: number;
  year: string;
  object_id: number;
}
// region IParamGetListDeliverySalesInvoice
export interface IParamGetListDeliveryHistory {
  lastId: number;
  id: number;
}
