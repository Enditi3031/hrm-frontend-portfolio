import { CompanyName } from "../constant";

export type ColsTable<T = any> = {
  child: Partial<ColsTable<T>>[];
  child_field: Partial<ColsTable<T>>[];
  title: string;
  hinTitle: string;
  rowspan: number;
  colspan: number;
  field: keyof T | "index" | "action" | "checkbox";
  show: boolean;
  sort: boolean;
  note: keyof T;
  stickyEnd: boolean;
  maximumFractionDigits: number;
  nowrap: boolean; //Để phân biệt có xuống dòng hay không
  translate: boolean;
  type:
    | "money" // Dùng code và symbol của dòng dữ liệu , chính là field của dòng dữ liệu
    | "currency" // Dùng code và symbol cố định được truyền thẳng từ table
    | "number"
    | "object"
    | "status"
    | "worktime"
    | "statusDevice"
    | "custom"
    | "month"
    | "date"
    | "datetime"
    | "currency"
    | "money"
    | "checkbox"
    | "file"
    | "link"
    | "vat"
    | "action"
    | "time"
    | "QR"
    | "attribute"
    | "code"
    | "report"
    | "controls"
    | "percent"
    | "index"
    | "string"
    | "compare"
    | "img"
    | "img_avatar"
    | "dayoffweek"
    | "percent"
    | "color";

  //Type object truyền thêm trường này
  object_id: keyof T;

  //Type file truyền thêm 2 trường này
  fileName: keyof T;
  path: keyof T;

  //Type currency truyền thêm 2 trường này
  code: keyof T;
  symbol: keyof T;

  //Type QR truyền thêm 2 trường này
  qr_id: keyof T;
  qr_name: keyof T;

  company: CompanyName[];

  class:
    | "line-limit-two"
    | "component-search"
    | "text-center"
    | "text-success"
    | "text-danger"; //line-limit-two
  tooltip: boolean; //true

  //type status
  status_key: keyof T;
  status_color: string[];
  status_color_field: { [key: string]: string };

  controls_type: "text" | "quantity" | "currency" | "date" | "select" | "";
  controls_type_select: "vat";
  controls_width: "50px" | "100px" | "150px" | "250px";

  color_key: keyof T;
};

export type Table<T = any, K = null> = {
  cols: Partial<ColsTable<T>>[];
  data: T[];
  total: number;
  qty_current?: number;
  valueSearch?: string;
  lastId: number | string | any;
  list_original?: T[];
  params?: K;
  params_default?: K;
  action?: {
    label: string;
    action: string;
    type: string;
    disabled: boolean;
    icon: string;
    color: string;
  }[];
};
