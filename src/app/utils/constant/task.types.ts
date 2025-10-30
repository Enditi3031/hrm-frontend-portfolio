import { IInputSelectData } from "~/services/api";

export enum StatusTask {
  dang_khoi_tao = "0",
  dang_thuc_hien = "1",
  hoan_thanh = "2",
  huy = "3",
  tu_choi = "4",
}

export const ColorStatusTask = [
    "alert-secondary ",
    "alert-warning ",
    "alert-success ",
    "alert-danger ",
    "alert-remove ",
];

export const StatusTaskSelect: IInputSelectData[] = [
  { name: "Đang khởi tạo", value: StatusTask.dang_khoi_tao },
  { name: "Đang thực hiện", value: StatusTask.dang_thuc_hien },
  { name: "Hoàn thành", value: StatusTask.hoan_thanh },
  { name: "Huỷ", value: StatusTask.huy },
  { name: "Từ chối", value: StatusTask.tu_choi },
];

