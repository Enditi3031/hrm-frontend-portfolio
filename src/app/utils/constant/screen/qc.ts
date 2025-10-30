import { CompanyName } from "../common.types";

export const SCREEN_QC = {
  do_kiem: {
    icon: "list",
    title: "measure",
    link: "",
    key: "measure",
    data: [],
    group: true,
  },
  cong_doan_qc: {
    icon: "list",
    title: "stageRequestPQc",
    link: "/quality/quality-produce",
    key: "stageRequestPQc",
    data: [],
  },

  nhat_ky_do_kiem: {
    icon: "list",
    title: "quality_work_diary",
    link: "/quality/quality-work-diary",
    key: "quality_work_diary",
    data: [],
  },

  nhap_ng_tu_khach_hang: {
    icon: "list",
    title: "importNgFromCustomer",
    link: "/quality/import-ng-customer",
    key: "importNgFromCustomer",
    data: [],
    company: [CompanyName.nakano],
  },
  tai_lieu_do_kiem: {
    icon: "list",
    title: "qcFile",
    link: "/quality/quality-file",
    key: "qcFile",
    data: [],
    company: [CompanyName.nakano],
  },
  lich_su_do_kiem: {
    icon: "list",
    title: "history",
    link: "",
    key: "history",
    data: [],
    group: true,
  },
  lich_su_do_kiem_nvl: {
    icon: "list",
    title: "quality_check_nvl",
    link: "/quality/quality-check-nvl",
    key: "quality_check_nvl",
    data: [],
  },
  lich_su_do_kiem_gcn: {
    icon: "list",
    title: "quality_check_outsourcing",
    link: "/quality/quality-check-outsourcing",
    key: "quality_check_outsourcing",
    data: [],
  },
  lich_su_do_kiem_noi_bo: {
    icon: "list",
    title: "quality_check_in",
    link: "/quality/quality-check-in",
    key: "quality_check_in",
    data: [],
  },
};