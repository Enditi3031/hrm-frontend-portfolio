export type IColsExcel<T = any> = {
  title: string;
  field: string;
  show?: boolean;
  sort?: boolean;
  required: boolean;
  index?: number;
  type: "number" | "string" | "date" | "datetime" | "type";
};
export type IColsExcelMap<T = any> = {
  [key: string]: IColsExcel<T>;
};
export type FieldDataItem = {
  field: string;
  index: number;
  required: boolean;
  type: "string" | "number";
};

export type FieldDataMap = { [key: string]: FieldDataItem };

export type OutputItem = {
  title: string;
  field: string;
  show: boolean;
  sort: boolean;
};
