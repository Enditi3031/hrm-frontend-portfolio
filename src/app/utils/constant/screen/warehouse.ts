import { CompanyName } from "../common.types";

export const SCREEN_WAREHOUSE = {
  warehouseStock: {
    icon: "list",
    title: "warehouseStock",
    link: "/warehouse/stock",
    key: "warehouseStock",
    data: [],
  },
  stockLevel: {
    icon: "list",
    title: "stockLevel",
    link: "/warehouse/stock-level",
    key: "stockLevel",
    data: [],
  },

  warehouseCheckStock: {
    icon: "list",
    title: "warehouseCheckStock",
    link: "/warehouse/inventory-stock-audit",
    key: "warehouseCheckStock",
    data: [],
  },
  warehouseBalance: {
    icon: "list",
    title: "warehouseBalance",
    link: "/warehouse/balance-stock-audit",
    key: "warehouseBalance",
    data: [],
  },
  // ĐÓNG GÓI
  package: {
    icon: "list",
    title: "package",
    link: "",
    key: "Package",
    data: [],
    group: true,
    company: [CompanyName.nakano],
  },
  requestPackage: {
    icon: "list",
    title: "requestPackage",
    link: "/warehouse/package-request",
    key: "requestPacking",
    data: [],
    company: [CompanyName.nakano],
  },
  managerPackage: {
    icon: "list",
    title: "managerPackage",
    link: "/warehouse/package",
    key: "managerPackage",
    data: [],
    company: [CompanyName.nakano],
  },
  pallets: {
    icon: "list",
    title: "pallets",
    link: "/warehouse/pallets",
    key: "pallets",
    data: [],
    company: [CompanyName.nakano],
  },
  //Nhập kho thu mua
  nhap_kho: {
    icon: "list",
    title: "importWarehouse",
    link: "",
    key: "importWarehouse",
    data: [],
    group: true,
  },

  nhap_kho_mua_hang: {
    icon: "list",
    title: "importPurchaseNVL",
    link: "/warehouse/pur-import",
    key: "importPurchaseNVL",
    data: [

      {
        icon: "list",
        title: "importBill",
        link: "/warehouse/pur-import/form",
        key: "requiredImportWarehousePur",
        data: [],
      },
    ],
  },

  nhap_kho_gcn: {
    icon: "list",
    title: "importTotalOutsourcing",
    link: "/warehouse/pur-import-outsourcing",
    key: "importTotalOutsourcing",
    data: [

      {
        icon: "list",
        title: "importBill",
        link: "/warehouse/pur-import-outsourcing/form",
        key: "requiredImportWarehousePur",
        data: [],
      },
    ],
  },
  nhap_kho_tu_khach_hang: {
    icon: "list",
    title: "importFromCustomer",
    link: "/warehouse/import-from-customer",
    key: "importFromCustomer",
    data: [

      {
        icon: "list",
        title: "importBill",
        link: "/warehouse/import-from-customer/form",
        key: "importFromCustomer",
        data: [],
      },
    ],
  },

  nhap_kho_thanh_pham: {
    icon: "list",
    title: "importProductFinish",
    link: "/warehouse/import-product",
    key: "importProductFinish",
    data: [],
    company: [CompanyName.nakano]
  },
  nhap_kho_khac: {
    icon: "list",
    title: "importWarehouseReuse_",
    link: "/warehouse/import-other",
    key: "importWarehouseReuse_",
    data: [],
  },
  cat_nvl: {
    icon: "list",
    title: "requestCutMaterial",
    link: "/warehouse/cut-nvl",
    key: "requestCutMaterial",
    data: [],
  },

  chuyen_doi_ma_hang: {
    icon: "list",
    title: "commodityCodeConversion",
    link: "/warehouse/change-product-inventory",
    key: "commodityCodeConversion",
    data: [],
  },

  nhap_kho_nvl_ng: {
    icon: "list",
    title: "importNVLNg",
    link: "/warehouse/import-nvl-ng",
    key: "importNVLNg",
    company: [CompanyName.nakano],
    data: [
      {
        icon: "list",
        title: "waitingImportWarehouse",
        link: "/warehouse/import-nvl-ng/request",
        key: "importNVLNg",
        data: [],
      },
      {
        icon: "list",
        title: "importNVLNg",
        link: "/warehouse/import-nvl-ng/form",
        key: "importNVLNg",
        data: [],
      },
    ],
  },
  nhap_kho_tp_ng: {
    icon: "list",
    title: "importProductNg",
    link: "/warehouse/import-tp-ng",
    key: "importProductNg",
    company: [CompanyName.nakano],
    data: [
      {
        icon: "list",
        title: "waitingImportWarehouse",
        link: "/warehouse/import-tp-ng/request",
        key: "importProductNg",
        data: [],
      },
      {
        icon: "list",
        title: "importProductNg",
        link: "/warehouse/import-tp-ng/form",
        key: "importProductNg",
        data: [],
      },
    ],
  },
  nhap_kho_ng_tu_khach_hang: {
    icon: "list",
    title: "importNgFromCustomer",
    link: "/warehouse/import-from-customer-ng",
    key: "importNgFromCustomer",
    data: [],
    company: [CompanyName.nakano],
  },
  xuat_kho: {
    icon: "list",
    title: "exportWarehouse",
    link: "",
    key: "exportWarehouse",
    data: [],
    group: true,
  },
  xuat_kho_nvl: {
    icon: "list",
    title: "exportProduce",
    link: "/warehouse/export-produce",
    key: "exportProduce",
    data: [],
  },
  xuat_kho_nvl_gcn: {
    icon: "list",
    title: "requiredExportGCNWarehouse",
    link: "/warehouse/export-nvl-outsourcing",
    key: "requiredExportGCNWarehouse",

    data: [],
  },
  xuat_kho_lr: {
    icon: "list",
    title: "exportProduceLr",
    link: "/warehouse/export-lr",
    key: "exportProduce",
    company: [CompanyName.nakano],
    data: [],
  },
  xuat_kho_fix: {
    icon: "list",
    title: "exportProduceFix",
    link: "/warehouse/export-fix",
    key: "exportProduceFix",
    data: [],
    company: [CompanyName.nakano],
  },

  xuat_kho_ng: {
    icon: "list",
    title: "exportProduceNg",
    link: "/warehouse/export-ng",
    key: "exportProduceNg",
    data: [],
    company: [CompanyName.nakano],
  },
  xuat_kho_thanh_pham: {
    icon: "list",
    title: "exportWarehouseTp",
    link: "/warehouse/export-sell",
    key: "exportWarehouseTp",
    data: [],
  },
  xuat_kho_khac: {
    icon: "list",
    title: "exportOther",
    link: "/warehouse/export-other",
    key: "exportOther",
    data: [],
  },
};
