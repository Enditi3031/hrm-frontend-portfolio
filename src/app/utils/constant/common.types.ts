
export const CommonColor = [
  "alert-danger",
  "alert-success",
  "alert-info",
  "alert-danger",
  "alert-danger",
];



export enum TypeWh {
  import_nvl = "0", // nhập kho mua NVL
  import_gcn = "1", // Nhập kho gia công ngoài
  import_other = "2",
  import_cut = "3",
  import_after_cut = "4",
  import_from_customer = "5",

  export_nvl = "6",
  export_gcn = "7",
  export_cut = "8",
  export_sell = "9",

  import_balance = "10",
  export_balance = "11",

  import_tp = "14", //QC kiểm tra hàng đạt
  import_tp_ng = "15",
  export_tp_ng = "16",

  import_nvl_ng = "17",
  export_nvl_ng = "18",

  machining_product = "19", //SX nhập hàng đạt
  service = "20",

  export_lr = "21",
  export_fix = "22",
  import_from_customer_ng = "23",
  minus_cost = "24",

  change_product_inventory = "25",

  export_other = "26",
}

export enum TypeErrFrom {
  in = "0",
  out = "1",
}

export const TypeErrFromColor = {
  [TypeErrFrom.in]: "alert-danger",
  [TypeErrFrom.out]: "alert-info",
};

export enum TypeWhBill {
  none = "0",
  import = "1",
  export = "2",
}

export enum TypeAmount {
  all = "0",
  good = "1",
  ng = "2",
}

export enum StatusProductPrice {
  create = "0",
  wait = "1",
  approved = "2",
  reject = "3",
  cancel = "4",
}

export type B = "0" | "1" | boolean;




export enum UnitCode {
  KG = "KG",
}

export enum ClassCode {
  MH = "MH",
  VC = "VC",
  NXK = "NXK",
  XLBM = 'XLBM',
  XLN='XLN'
}

export enum StepCode {
  NHAP_NVL_TU_KH = "NVLKH",
  CAT_NVL_KHO = "XNCVL",
  XUAT_NVL_GCN = "XNCC",
  XUAT_SUA = "XS",
  XUAT_LR = "XLKLR",
  XUAT_NVL = "XKSX",

  MUA_VL = "MVL",

  DGTP = 'ĐGTP'
}

export enum DepartmentCode {
  THU_MUA = "PP",
}

export enum TypeProduct {
  normal = "0",
  lr = "1",
}

export enum CompanyName {
  ohno = "ohno",
  nakano = "nakano",
}

export interface IRouter {
  icon?: string;
  title: string;
  link: string;
  key: string;
  group?: boolean;
  data?: IRouter[];
  company?: CompanyName[];
}

export const ck_editor = {
  extraPlugins: "youtube",
  toolbarGroups: [
    //  { name: 'clipboard', groups: ['clipboard', 'undo'] },
    //  { name: 'editing', groups: ['find', 'selection', 'spellchecker'] },
    // { name: 'links' },
    { name: "insert" },
    //     { name: 'forms' },

    { name: "tools" },
    { name: "document", groups: ["mode", "document", "doctools"] },
    { name: "others" },
    "/",
    { name: "basicstyles", groups: ["basicstyles", "cleanup"] },
    {
      name: "paragraph",
      groups: ["list", "indent", "blocks", "align", "bidi"],
    },
    { name: "styles" },
    { name: "colors" },
    { name: "about" },
  ],
  allowedContent: true,
  removePlugins: "magicline",
  autoParagraph: false,
};

export interface M<T> {
  january: T;
  february: T;
  march: T;
  april: T;
  may: T;
  june: T;
  july: T;
  august: T;
  september: T;
  october: T;
  november: T;
  december: T;
  year?: T;
}

export const MONTH_ARR = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

export enum CurrencyCode {
  vnd = "VND",
  jpy = "JPY",
  usd = "USD",
}

export enum CurrencySymbol {
  vnd = "₫",
  jpy = "¥",
  usd = "$",
}

export enum CODE_PRINT {
  YEU_CAU_BAO_GIA = "YEU_CAU_BAO_GIA", //main
  QR_CHI_TIET_THU_MUA = "QR_CHI_TIET_THU_MUA",

  BAO_GIA_KD = "BAO_GIA_KD", //main
  BAO_GIA_KD_VN = "BAO_GIA_KD_VN",
  BAO_GIA_KD_JPY = "BAO_GIA_KD_JPY",
  BAO_GIA_KD_KH_JPY = "BAO_GIA_KD_KH_JPY",

  DON_GIA_CONG_NGOAI = "DON_GIA_CONG_NGOAI",

  QR_DHCT_SX = "QR_DHCT_SX",

  NHAP_KHO = "NHAP_KHO",
  NHAP_KHO_MUA_NVL = "NHAP_KHO_MUA_NVL",
  NHAP_KHO_GCN = "NHAP_KHO_GCN",
  NHAP_KHO_TAN_DUNG = "NHAP_KHO_TAN_DUNG",
  NHAP_KHO_THANH_PHAM = "NHAP_KHO_THANH_PHAM",
  QR_YEU_CAT_NVL = "QR_YEU_CAT_NVL",

  XUAT_KHO = "XUAT_KHO",
  XUAT_KHO_NVL = "XUAT_KHO_NVL",
  XUAT_KHO_THANH_PHAM = "XUAT_KHO_THANH_PHAM",

  PRINT_DELIVERY_SKM = "PRINT_DELIVERY_SKM",
  PRINT_IMPORT_WAREHOUSE_SKM = "PRINT_IMPORT_WAREHOUSE_SKM",
  PRINT_EXPORT_WAREHOUSE_SKM = "PRINT_EXPORT_WAREHOUSE_SKM",
  PRINT_PURCHASE_QUOTATION_REQUEST = "PRINT_PURCHASE_QUOTATION_REQUEST",
  PRINT_INVOICE_PACKING_LIST_SKM = "PRINT_INVOICE_PACKING_LIST_SKM",
  PRINT_IMPORT_MATERIALS = "PRINT_IMPORT_MATERIALS",
  PRINT_IMPORT_PRODUCT_SKM = "PRINT_IMPORT_PRODUCT_SKM",
  PRINT_EXPORT_MATERIALS = "PRINT_EXPORT_MATERIALS",
  PRINT_EXPORT_PRODUCT_DELIVERY_SKM = "PRINT_EXPORT_PRODUCT_DELIVERY_SKM",
  PRINT_EXPORT_VLC = " PRINT_EXPORT_VLC",
  PRINT_IMPORT_REUSE = "PRINT_IMPORT_REUSE",
  PRINT_DELIVERY = "PRINT_DELIVERY_ACCOUNTING",

  PRINT_REVENUE_CUSTOMER = "PRINT_REVENUE_CUSTOMER",
  PRINT_WORKSHEET = "PRINT_WORKSHEET",
  PRINT_IMPORT_OUTSOURCE = "PRINT_IMPORT_OUTSOURCE",
  PRINT_PURCHASE_REQUEST = "PRINT_PURCHASE_REQUEST",
  QR_PACKAGED = "QR_PACKAGED",
  BOX_PACKAGE = "BOX_PACKAGE",
  QR_XUAT__KHO_GCN = "QR_XUAT__KHO_GCN",
  NOUHINSHO = "NOUHINSHO",
  QR_NHAN_VIEN = "QR_NHAN_VIEN",
  QR_NHAP__KHO_TAN_DUNG = "QR_NHAP__KHO_TAN_DUNG",
  BAO_LOI_SX = "BAO_LOI_SX",
  BAO_LOI_QC = "BAO_LOI_QC",

  BC_DOANH_THU_VA_CHI_PHI = "BC_DOANH_THU_VA_CHI_PHI",
  NGUYEN_CONG = "NGUYEN_CONG",
  NGUYEN_CONG_SX = "NGUYEN_CONG_SX",

  INVOICE_PACKING_LIST = "INVOICE_PACKING_LIST",
  QR_GIA_CONG_NGOAI = "QR_GIA_CONG_NGOAI",
  XUAT_KHO_NVL_THU_MUA = "XUAT_KHO_NVL_THU_MUA",
  BC_HANG_TON = "BC_HANG_TON",
  BC_CHI_TIET_NHA_SX = "BC_CHI_TIET_NHA_SX",
  NHAP_KHO_MUA_NVL_TM = "NHAP_KHO_MUA_NVL_TM",
  AGGREGATE_ORDERS = "AGGREGATE_ORDERS",
  BC_CHI_PHI_MAY = "BC_CHI_PHI_MAY",
  BC_MAY = "BC_MAY",
  PHIEU_KIEM_KHO = "PHIEU_KIEM_KHO",
  TON_KHO_QR = "TON_KHO_QR",
  INVENTORY_PRODUCT = "INVENTORY_PRODUCT",
  PHIEU_KIEM_KHO_LECH = "PHIEU_KIEM_KHO_LECH",
  BC_DOANH_THU_THEO_KH = "BC_DOANH_THU_THEO_KH",
  EXPENDITURE_PLAN = "EXPENDITURE_PLAN",
  PLAN_RECEIVE_MONEY = "PLAN_RECEIVE_MONEY",
  QR_KIEM_KHO = "QR_KIEM_KHO",
  EXPENDITURE_TOTAL = "EXPENDITURE_TOTAL",
  GIA_TON_KHO = "GIA_TON_KHO",
  INCOME_TOTAL = "INCOME_TOTAL",
}

export enum MaterialGroupCode {
  PRODUCT = "thanhpham",
  DICHVU = "DICHVU",

  MATERIAL = "nguyenvatlieu",
  FIX = "doga",
  VATTU = "VATTU",
  DUNGCUDO = "DUNGCUDO",
  TOOL = "daocu",
  THIETBI = "THIETBI",
  KHAC = "KHAC",
  NONE = "",
}

export enum CommonValueStatic {
  STATIC = "1",

  MATERIAL_RAW_PHOI = "0", // vật liệu phôi
  MATERIAL_RAW_THO = "1", // vật liệu thô,

  DEFAULT_OPTION = "1",
}

export enum FileBusiness {
  task = "task", //file task
  experience = "experience", //KInh nghiệm
  quotation = "quotation", // Báo giá
  quotation_standard = "quotation_standard", //Tiêu chuẩn báo giá
  quotation_step = "quotation_step",
  sx = "sx", //Sản xuất
  release_draw = "release_draw", //Phát hành bản vẽ
  quotation_pur_cost = "quotation_pur_cost",
  price_supplier = "price_supplier",
  invoice_detail = "invoice_detail",
  invoice_detail_attach = "invoice_detail_attach",
  object = "object",
  invoice = "invoice",
  app = "app",
  qc = "qc",
  request_inventory = "request_inventory",
  deduction_slip = "deduction_slip",
}

export enum FilePath {
  task = "task", //file task
  experience = "experience", //file kinh nghiệm
  draw = "draw", //file bản vẽ
  standard = "standard", //file tiêu chuẩn
  quotation_pur = "quotation_pur", //file báo giá nhà cung cấp
  object = "object", //file báo giá nhà cung cấp
  file = "file",
  app = "app",
  invoice_detail_attach = 'invoice_detail_attach'
}

export enum TypeProductQuotation {
  repeat = "1",
  noRepeat = "0",
}

export enum MaterialGroupTypeValueStatic {
  NVLPhoi = "0",
  NVLTho = "1",
  ThanhPham = "2",
  DaoCu = "3",
}

export enum ObjectTypeValueStatic {
  CUSTOMER = "0",
  SUPPLIER = "1",
  ALL = "2",
  ALL_CUS_SUPP = "all",
}

export enum InvoiceTypeValueStatic {
  DONTHUMUA = "0",
  GIACONGNGOAI = "1",
}

export enum InvoiceExportMaterialValueStatic {
  khongXuatNVL = "0",
  coXuatNVL = "1",
}

export enum TypeCost {
  PERCENT = "1",
  ORIGINAL = "0",
}

export enum Unit {
  weightSpecify = "g/cm³",
  volume = "cm³",
  weight = "kg",
  length = "mm",
  pcs = "pcs",
}

export enum isSurfaceValueStatic {
  khongXLBM = "0",
  coXLBM = "1",
}

export enum ImportInventory {
  gcn = "12",
  mua_nvl = "2",
  production = "8",
}

export enum StatusWarehouse {
  create = "0",
  qc = "1",
  imported = "2",
  exported = "2",
}

export enum TypeAttribute {
  incoterms = "0", //incoterms
  typeCostOther = "1", //Yêu cầu khác của loại chi phí
  typeCostInAmount = "2", //Chi phí nội bộ theo lần
  typeCostInTime = "3", //Chi phí nội bộ theo thười gian
  reasonCancelQuotation = "4", //Lý do hủy ban ve
  err_cause = "5", //Nguyên nhân lỗi sản xuất
  type_group_ng = "6", //Phân loại NG
  type_ng = "7", //Cấu hình NG
  reasonRejectQuotation = "8", //Lý do từ chối báo giá
  reasonStopProduction = "9", //Lý do ngưng sản xuất
}

export interface IColumnChart<T = null> {
  name: string;
  value: keyof T;
  type: "column" | "line" | "stacked_column" | "pie";
}

export interface IDataCategory {
  category: string;
  value: number;
}


export enum TableStoreKey{

  //Kinh doanh
  kd_tong_hop_bao_gia = 'kd_tong_hop_bao_gia'

}

export enum objectBlock {
  block = '0',
  unblock = '1',
}

export const ObjectBlockColor = [
  "alert-done",
  "alert-warning",
]
export const StatusAbsent =[
  "alert-warning",
  "alert-done",
  "alert-red",
]