import { SCREEN_APPROVE } from "./brain";
import { title } from "~/app-dev/config-screen/config-screen.enum";
import { CompanyName } from "../common.types";
import { da } from "date-fns/locale";
import { lineTo } from "@amcharts/amcharts4/.internal/core/rendering/Path";

export const SCREEN_PARTNER = {
  customerMenu: {
    icon: "list",
    title: "customerMenu",
    link: "/object/customer",
    key: "customerMenu",
    data: [],
  },
};

export const SCREEN_CATEGORY = {
  allowance: {
    icon: "list",
    title: "allowance",
    link: "/category/allowance",
    key: "allowance",
    data: [],
  },
  insurance: {
    icon: "list",
    title: "insurance",
    link: "/category/insurance",
    key: "insurance",
    data: [],
  },
  absent: {
    icon: "list",
    title: "absent",
    link: "/category/absent",
    key: "absent",
    data: [],
  },
  contract: {
    icon: "list",
    title: "contract",
    link: "/category/contract",
    key: "contract",
    data: [],
  },
  scale_salary: {
    icon: "list",
    title: "scale-salary",
    link: "/category/scale-salary",
    key: "scale-salary",
    data: [],
  },
  taxPersional: {
    icon: "list",
    title: "tax-persional",
    link: "/category/tax-persional",
    key: "tax-persional",
    data: [],
  },
  taxDeducted: {
    icon: "list",
    title: "tax-deducted",
    link: "/category/tax-deducted",
    key: "tax-deducted",
    data: [],
  },
  positionAllowance: {
    icon: "list",
    title: "positionAllowance",
    link: "/category/position-allowance",
    key: "position-allowance",
    data: [],
  },
};

export const SCREEN_DASHBOARD = {
  dashboard: {
    icon: "list",
    title: "dashboard",
    link: "/dashboard/dashboard",
    key: "dashboard",
    data: [],
  },

  department: {
    icon: "list",
    title: "department",
    link: "/dashboard/department",
    key: "department",
    data: [],
  },
  position: {
    icon: "list",
    title: "position",
    link: "/dashboard/position",
    key: "position",
    data: [],
  },
  codeDepartmentPosition: {
    icon: "list",
    title: "codeDepartmentPosition",
    link: "/dashboard/code-department-position",
    key: "codeDepartmentPosition",
    data: [],
  },
};

export const SCREEN_LEAVEABSENCE = {
  absenceCreate: {
    icon: "list",
    title: "createHrmAbsent",
    link: "/leave-absence/absence-create",
    key: "absenceCreate",
    data: [],
  },
  leaveAbsence: {
    icon: "list",
    title: "confirmLeave",
    link: "/leave-absence/leave",
    key: "leaveAbsence",
    data: [],
  },
  approveleave: {
    icon: "list",
    title: "listHrmAbsent",
    link: "/leave-absence/approve-leave",
    key: "approveleave",
    data: [],
  },
  leaveremain: {
    icon: "list",
    title: "remain",
    link: "/leave-absence/leave-remain",
    key: "leaveremain",
    data: [],
  },
  calendar: {
    icon: "list",
    title: "hrmOffCalendar",
    link: "/leave-absence/calendar",
    key: "calendar",
    data: [],
  },
};

export const SCREEN_SALARYALLOWANCE = {
  allowance: {
    icon: "list",
    title: "allowance",
    link: "/salary-allowance/allowance",
    key: "allowance",
    data: [],
  },
  advance: {
    icon: "list",
    title: "advanceList",
    link: "/salary-allowance/advance",
    key: "advance",
    data: [],
  },
  reqAdvance: {
    icon: "list",
    title: "requestAdvance",
    link: "/salary-allowance/req-advance",
    key: "reqAdvance",
    data: [],
  },
  salaryHistory: {
    icon: "list",
    title: "salaryHistory",
    link: "/salary-allowance/salary-history",
    key: "salaryHistory",
    data: [],
  },
  staffHistory: {
    icon: "list",
    title: "staffHistory",
    link: "/salary-allowance/staff-history",
    key: "staff-history",
    data: [],
  },
};

export const SCREEN_REPORTANALYSIS = {
  payrollBonus: {
    icon: "list",
    title: "payrollBonus",
    link: "/report/payroll-bonus",
    key: "payrollBonus",
    data: [],
  },
};

export const SCREEN_CONFIRM = {
  //  confirm: {
  //   icon: "list",
  //   title: "Confirm",
  //   link: "/confirm/confirm",
  //   key: "confirm",
  //   data: [],
  // },
  confirmAdvance: {
    icon: "list",
    title: "advanceHistory",
    link: "/confirm/confirm-advance",
    key: "confirmAdvance",
    data: [],
  },
  confrimAbsent: {
    icon: "list",
    title: "confrimAbsent",
    link: "/confirm/confirm-absent",
    key: "confrimAbsent",
    data: [],
  },
};

export const SCREEN_RECRUITMENT = {
  recruitment: {
    icon: "list",
    title: "recruitment",
    link: "/recruitment/recruitment",
    key: "recruitment",
    data: [],
  },
};

export const SCREEN_DOCUMENT = {
  document: {
    icon: "list",
    title: "documentInternal",
    link: "/document/document",
    key: "document",
    data: [],
  },
};

export const SCREEN_CONFIG = {
  // processor: {
  //   icon: "list",
  //   title: "configProcessor",
  //   link: "/config/processor",
  //   key: "configProcessor",
  //   data: [],
  // },
  // processStep: {
  //   icon: "list",
  //   title: "configProcessStep",
  //   link: "/config/process-step",
  //   key: "configProcessStep",
  //   data: [],
  // },
  // configStage: {
  //   icon: "list",
  //   title: "configStage",
  //   link: "/config/config-stage",
  //   key: "configStage",
  //   data: [],
  // },
  // configPriority: {
  //   icon: "list",
  //   title: "configPriority",
  //   link: "/config/config-priority",
  //   key: "configPriority",
  //   data: [],
  // },

  // application: {
  //   icon: "list",
  //   title: "application",
  //   link: "/config/app",
  //   key: "application",
  //   data: [],
  // },
  bank: {
    icon: "list",
    title: "bank",
    link: "/config/bank",
    key: "bank",
    data: [],
  },
  // absent: {
  //   icon: "list",
  //   title: "absent",
  //   link: "/config/absent",
  //   key: "absent",
  //   data: [],
  // },
  discipline: {
    icon: "list",
    title: "discipline",
    link: "/config/discipline",
    key: "discipline",
    data: [],
  },
  // config_contract: {
  //   icon: "list",
  //   title: "config_contract",
  //   link: "/config/config-contract",
  //   key: "config_contract",
  //   data: [],
  // },
  // config_salary: {
  //   icon: "list",
  //   title: "config_salary",
  //   link: "/config/config-salary",
  //   key: "config_salary",
  //   data: [],
  // },
  // config_allowance: {
  //   icon: "list",
  //   title: "config_allowance",
  //   link: "/config/config-allowance",
  //   key: "config_allowance",
  //   data: [],
  // },
  config_device: {
    icon: "list",
    title: "Device",
    link: "/config/config-device",
    key: "device",
    data: [],
  },
  // work_type_time: {
  //   icon: "list",
  //   title: "WorkTimeType",
  //   link: "/config/work-time-type",
  //   key: "work_type_time",
  //   data: [],
  // },
  // work_shift: {
  //   icon: "list",
  //   title: "CalendarWorkTimeType",
  //   link: "/config/work-shift",
  //   key: "work-shift",
  //   data: [],
  // },
  // dayoffweek: {
  //   icon: "list",
  //   title: "day_of_week",
  //   link: "/config/dayoffweek",
  //   key: "dayoffweek",
  //   data: [],
  // },

  // generalSettingEmailSMTP: {
  //   icon: "list",
  //   title: "generalSettingMailSMTP",
  //   link: "/config/config-smtp",
  //   key: "generalSettingEmailSMTP",
  //   data: [],
  // },

  template: {
    icon: "list",
    title: "generalSettingTemplate",
    link: "/config/template",
    key: "generalSettingTemplate",
    data: [],
  },
  account: {
    icon: "list",
    title: "account",
    link: "/config/account",
    key: "account",
    data: [],
  },
  permissionsAccount: {
    icon: "list",
    title: "permissionsAccount",
    link: "/config/pms-account",
    key: "permissionsAccount",
    data: [
      {
        icon: "list",
        title: "pmsByUser",
        link: "/config/pms-account/user",
        key: "pmsByUser",
        data: [],
      },
      {
        icon: "list",
        title: "pmsByGroup",
        link: "/config/pms-account/group",
        key: "pmsByGroup",
        data: [],
      },
    ],
  },
  permission: {
    icon: "list",
    title: "permissionGroup",
    link: "/config/permission",
    key: "permissionGroup",
    data: [],
  },
};
