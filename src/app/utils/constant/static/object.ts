import { id } from "date-fns/locale";

export const genderList = [
  { name: "male", value: "1" },
  { name: "female", value: "0" },
];
export const Object_type_list = [
  { name: "organization", value: "1" },
  { name: "individual", value: "0" },
];
export const typeList = [
  { name: "foreign_country", value: "0" },
  { name: "domestic", value: "1" },
  { name: "export_processing_zone", value: "2" },
];
export enum objectType {
  customer = "0",
  supplier = "1",
  customer_supplier = "2",
}

export const paymentType = [
  { name: "no_select", keys: "0", value: "0" },
  { name: "transfer", keys: "1", value: "1" },
  { name: "cash", keys: "2", value: "2" },
];

export const billingCycleList = [
  { name: "inMonth", value: 0 },
  { name: "oneMonth", value: 1 },
  { name: "twoMonth", value: 2 },
  { name: "threeMonth", value: 3 },
  { name: "fourMonth", value: 4 },
  { name: "fiveMonth", value: 5 },
];

export const typeAbsent = [
  { name: "no_leave_deduction", value: "0" },
  { name: "deduct_leave", value: "1" },
];
export const typeContract = [
  { name: "Không xác định thời hạn", value: "0" },
  { name: "Xác định thời hạn", value: "1" },
];
export const typeAllowance = [
  { name: "Cho tất cả nhân viên", value: "0" },
  { name: "Theo từng nhân viên", value: "1" },
];
export const typeDeducted = [
  { name: "BHXH", value: 1 },
  { name: "Thuế", value: 2 },
];
export const typeTaxDeducted = [
  { name: "Không giảm trừ thuế", value: "1" },
  { name: "Có giảm trừ thuế", value: "0" },
];
export const WeekDays = [
  { name: "Thứ 2", value: 1 },
  { name: "Thứ 3", value: 2 },
  { name: "Thứ 4", value: 3 },
  { name: "Thứ 5", value: 4 },
  { name: "Thứ 6", value: 5 },
  { name: "Thứ 7", value: 6 },
  { name: "Chủ nhật", value: 7 },
];
export const deDeduct = [
  { name: "Người đóng thuế", value: "0" },
  { name: "Người phụ thuộc", value: "1" },
];
export const typeSalaryDetail = [
  { name: "Khấu trừ", value: "0" },
  { name: "Bonus", value: "1" },
];
export const ViewMode = [
  { id: "month", name: "Theo tháng" },
  { id: "day", name: "Theo ngày" },
];
export const ViewStatus = [
  { id: "all", name: "Tất cả",value:"all" },
  { id: "waiting", name: "Chờ duyệt",value:"0" },
  { id: "approved", name: "Đã duyệt",value:"1" },
  { id: "rejected", name: "Đã từ chối",value:"2" },
];
export const ViewStatusPay = [
  { id: "all", name: "Tất cả"},
  { id: "unpaid", name: "Chưa thanh toán" },
  { id: "paid", name: "Đã thanh toán" },

];
