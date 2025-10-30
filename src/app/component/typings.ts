

export enum commonDropDown {
  department = "department",
  position = "position",
  stepGroup = "step_group",
  currencyUnit = "currency_unit",
  unit = "unit",
  materialGroup = "material_group",
}

export enum accountType {
  account = "0",
  employee = "1",
  employeeAndaccount = "2",
}

export enum decimalPoint {
  amount = "o_2",
  price = "o_3",
  vat_value = "o_4",
  total_before_vat = "o_5",
  total_after_vat = "o_6",
  total_discount = "o_7",
  decimal_separator = "o_8",
  thousandth_separator = "o_9",
}

export enum emailSMTPMethod {
  none = "none",
  ssl = "ssl",
  tls = "tls",
}

export enum emailSMTPType {
  heThong = "0",
  baoGia = "1",
}

export enum invoiceReasonType {
  reasonIn = "0",
  reasonOut = "1",
}

export enum productionReasonType {
  reasonIn = "0",
  reasonOut = "1",
}

// export enum apiUploadFile {
//   post = "https://skm-dev.chips.com.vn/upload",
//   get = "https://skm-dev.chips.com.vn/upload/file/",
// }



export enum currency {
  JPY = 2,
}
export enum objectGroupType {
  customer = "0",
  supplier = "1",
}

export enum attachmentType {
  account = "0",
  object = "1",
  contract = "2",
  contractDetail = "3",
  quotation = "4",
  production_experience = '5'
}

export enum templateType {
  baoGia = "0",
  donHang = "1",
}

export enum templateLang {
  vi = "vi",
  en = "en",
  jp = "jp",
}

export enum materialGroup {
  package = "package",
}

export enum permissionGroupRelationshipType {
  account = "0",
  accountGroup = "1",
  department = "2",
  position = "3",
}
export enum quotation {
  huyDuyet = "0",
  chuaDuyet = "1",
  daDuyet = "2",
}
