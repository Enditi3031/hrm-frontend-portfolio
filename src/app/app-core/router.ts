import { IRouter } from "~/utils";
import {
  SCREEN_CATEGORY,
  SCREEN_CONFIRM,
  SCREEN_DASHBOARD,
  SCREEN_DOCUMENT,
  SCREEN_HRM,
  SCREEN_LEAVEABSENCE,
  SCREEN_RECRUITMENT,
  SCREEN_REPORTANALYSIS,
  SCREEN_SALARYALLOWANCE,
} from "~/utils/constant/screen";

import { SCREEN_CONFIG } from "~/utils/constant";

import { SCREEN_CHECKIN } from "~/utils/constant/screen/checkin";
import { object } from "@amcharts/amcharts4/core";

export const routerList: IRouter[] = [
  //Danh mục
  {
    icon: "category",
    title: "Category",
    link: "/category",
    key: "category",
    data: Object.values(SCREEN_CATEGORY),
  },
  //Sơ đồ tổ chức
  {
    icon: "dashboard",
    title: "organazationChart",
    link: "/dashboard",
    key: "dashboard",
    data: Object.values(SCREEN_DASHBOARD),
  },
  //Thông tin nhân sự
  {
    icon: "account_circle",
    title: "hrmInfo",
    link: "/hrm",
    key: "hrm",
    data: Object.values(SCREEN_HRM),
  },
  //Văn bản nội bộ
  {
    icon: "description",
    title: "documentInternal",
    link: "/document",
    key: "document",
    data: Object.values(SCREEN_DOCUMENT)
  },

  //Chấm công
  {
    icon: "access_time",
    title: "checkin",
    link: "/check-in",
    key: "checkin",
    data: Object.values(SCREEN_CHECKIN),
  },
  //Tính lương
  {
    icon: "attach_money",
    title: "salaryCalculate",
    link: "/salary-allowance",
    key: "salaryAllowance",
    data: Object.values(SCREEN_SALARYALLOWANCE),
  },

  //Nghỉ phép & vắng mặt
  {
    icon: "calendar_month",
    title: "leaveAbsence",
    link: "/leave-absence",
    key: "leaveAbsence",
    data: Object.values(SCREEN_LEAVEABSENCE),
  },

  //Báo cáo
  {
    icon: "summarize",
    title: "report",
    link: "/report",
    key: "reportAnalysis",
    data: Object.values(SCREEN_REPORTANALYSIS),
  },
  //Duyệt
  {
    icon: "check",
    title: "Confirm",
    link: "/confirm",
    key: "confirm",
    data: Object.values(SCREEN_CONFIRM),
  },
  //Tuyển dụng
  {
    icon: "group_add",
    title: "recruitment",
    link: "/recruitment",
    key: "recruitment",
    data: Object.values(SCREEN_RECRUITMENT)
  },
  //Cấu hình hệ thống
  {
    icon: "settings",
    title: "configSystem",
    link: "/config",
    key: "config",
    data: Object.values(SCREEN_CONFIG),
  },
];
