import { concatMap, finalize, take } from "rxjs/operators";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import * as CryptoJS from "crypto-js";
import { Observable, of } from "rxjs";
import { socket_sv } from "src/app/utils/index";
import { AlertActionService } from "./component/alert/alert-action/alert-action.service";
import { HttpClient } from "@angular/common/http";
import * as moment from "moment";
import { environment } from "src/environments/environment";
import { CookieUtils } from "./utils/data-application/cookie.utils";
import * as XLSX from "xlsx";
import {
  Admin_AuthenService,
  IPermissions,
  IUserApplication,
} from "./services/api/admin";
import {
  FieldDataMap,
  IColsExcel,
  IColsExcelMap,
  OutputItem,
} from "./utils/models/importExcel.interface";
import { ColsTable } from "./utils/models/table.interface";

@Injectable()
export class globals {
  userRole: string;
  constructor(
    private http: HttpClient,
    public router: Router,
    private alertActionService: AlertActionService
  ) {}

  public keyPermission: IPermissions[];
  public info: Partial<IUserApplication> = {};
  public app: any = {};
  public lastIdDefault = 999999999999999;
  public timeoutDefault = 15000; //15 seconds
  public decimalPoint: any = false;
  public minValueForm = 0.0001;
  socket_sv = socket_sv;
  readonly urlPostImage ={
    get: environment.domain + "faces/",
    post: environment.domain + "api/uplimgprod/"
  }
  readonly apiUploadFile = {
    get: environment.domain + "upload/",
    post: environment.domain + "upload-file/",
  };
  readonly apiUploadPath = {
    blueprint: "blueprint/",
    app: "app/",
    contract: "contract/",
    production_experience: "production-experience/",
  };
  environment = environment;

  getMaterialByName(name: string): string {
    const str = "";
    if (!name) return str;

    // Cắt chuỗi theo dấu "/"
    const parts: any[] = name.split("/");

    // Lấy phần tử cuối cùng
    if (parts.length < 2) return "";
    const lastPart: string = parts[parts.length - 1];

    return lastPart || "";
  }
  removeMaterialByName(name: string): string {
    const str = "";
    if (!name) return str;
    // Tách chuỗi theo ký tự '/'
    const parts: string[] = name.split("/");
    if (parts.length < 1) return name;
    // Bỏ đi phần tử cuối cùng và giữ lại đoạn còn lại
    const result: string = parts.slice(0, -1).join("/");
    return result;
  }
  public localStorageUSER = {
    account: {},
    logout: {
      submit: () => {
        const data = this.localStorageUSER.info.get();
        if (Object.keys(data).length > 0) {
          Admin_AuthenService.logout$({ id: data.id })
            .pipe(
              take(1),
              finalize(() => {})
            )
            .subscribe(() => {});
        }
        CookieUtils.clear();
        this.localStorageUSER.info.remove();
        this.router.navigate(["/login"]);
      },
    },
    info: {
      key: "localStorageUSER",
      set: (data: any) => {
        this.keyPermission =
          data && data["permission"] ? data["permission"] : {};
        this.info = data;
        data = typeof data === "object" ? JSON.stringify(data) : data;
        window.localStorage.setItem(this.localStorageUSER.info.key, data);
      },
      remove: () => {
        window.localStorage.removeItem(this.localStorageUSER.info.key);
      },
      get: () => {
        try {
          if (window.localStorage.getItem(this.localStorageUSER.info.key)) {
            const data: any = window.localStorage.getItem(
              this.localStorageUSER.info.key
            );
            return JSON.parse(data);
          } else {
            this.localStorageUSER.info.remove();
            this.router.navigate(["/admin/login"]);
           return false;
          }
        } catch (error) {
          this.localStorageUSER.info.remove();
          this.router.navigate(["/admin/login"]);
          return false;
        }
      },
      check: () => {
        return window.localStorage.getItem(this.localStorageUSER.info.key)
          ? true
          : false;
      },
    },
    decimalPoint: {
      key: "localStorageDecimalPoint",
      set: (data: any) => {
        this.decimalPoint = data;
        data = typeof data === "object" ? JSON.stringify(data) : data;
        window.localStorage.setItem(
          this.localStorageUSER.decimalPoint.key,
          data
        );
      },
      remove: () => {
        window.localStorage.removeItem(this.localStorageUSER.decimalPoint.key);
      },
      get: () => {
        try {
          if (
            window.localStorage.getItem(this.localStorageUSER.decimalPoint.key)
          ) {
            const data: any = window.localStorage.getItem(
              this.localStorageUSER.decimalPoint.key
            );
            return JSON.parse(data);
          } else {
            this.localStorageUSER.decimalPoint.remove();
            this.router.navigate(["/admin/login"]);
            return false;
          }
        } catch (error) {
          this.localStorageUSER.decimalPoint.remove();
          this.router.navigate(["/admin/login"]);
          return false;
        }
      },
      check: () => {
        return window.localStorage.getItem(
          this.localStorageUSER.decimalPoint.key
        )
          ? true
          : false;
      },
    },
  };

  public crypto = {
    secret: "chips-salt",
    encrypt: (value: string | number) => {
      let en = CryptoJS.AES.encrypt(
        value?.toString(),
        this.crypto.secret
      ).toString();
      en = en.replace(/\+/g, "%2B");
      return en;
    },
    decrypt: (value: string) => {
      return CryptoJS.AES.decrypt(
        decodeURIComponent(value || "").toString(),
        this.crypto.secret
      )?.toString(CryptoJS.enc.Utf8);
    },
    link: (link: string, params: any, skip = false) => {
      const key = Object.keys(params);
      for (let i = 0; i < Object.keys(params).length; i++) {
        params[key[i]] = this.crypto.encrypt(params[key[i]]);
      }
      this.router.navigate([link], { queryParams: params });
    },
  };

  timeOutFunct = (result: any) => {
    this.alertActionService.errorTimeout();
  };

  formatDate = (
    value: string | number,
    formatIn = "YYYYMMDDHHmmss",
    formatOut = "DD/MM/YYYY HH:mm:ss"
  ) => {
    if (!value || value === "" || value === null) return "";
    const date = moment(value, formatIn).format(formatOut);
    if (date === "Invalid Date") return "";
    return date;
  };

  postUpload(data: any = {}, path: string): Observable<{}> {
    console.log("data_upload", data);

    const body = {
      fileType: data["fileType"],
      file_data: (data["file_data"] || {})
        .toString()
        .replace(/^data:image\/\w+;base64,/, ""),
      size: data["size"],
      path: path,
      encodeType: data["encodeType"],
    };
    console.log("body_upload", body);

    const headers = {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    };
    return this.http.post<{}>(this.apiUploadFile.post, body, headers).pipe(
      concatMap((item: any) => {
        return of({
          ...item,
          data: {
            ...item?.data,
            name: data.name || "",
          },
        });
      })
    );
  }

  format_float(num: any) {
    const roundNumInt = (Math.round(num * 100) / 100).toFixed(0);
    const roundNum2Decimal = (Math.round(num * 100) / 100).toFixed(2);
    if (roundNumInt == roundNum2Decimal) {
      return roundNumInt;
    } else {
      return roundNum2Decimal;
    }
  }

  setLanguage(value: string): void {
    window.localStorage.setItem("language", value || "vi");
  }

  getLanguage(): string {
    return window.localStorage.getItem("language") || "vi";
  }
  timeOutFunctLogout = (reqInfo: any) => {};
  dateFormat(): string[] {
    return [
      "DD-MM-YYYY",
      "DD/MM/YYYY",
      "DD/M/YYYY",
      "DDMMYYYY",
      "DD.MM.YYYY",
      // "MM-DD-YYYY",
      // "MM/DD/YYYY",
      // "MM.DD.YYYY",
      //
      // "M/D/YYYY", // Thêm định dạng 'M/D/YYYY'
      "D.M.YYYY",
      // "MM/D/YYYY", // Thêm định dạng 'M/D/YYYY'
      "DD.M.YYYY",
      // "M/DD/YYYY", // Thêm định dạng 'M/D/YYYY'
      "D.MD.YYYY",
      "YYYYMMDD",
      "YYYY-MM-DD",
      "YYYY/MM/DD",
      "YYYY.MM.DD",
    ];
  }
  extractFieldColumns(fieldData: IColsExcelMap): {
    title: string;
    field: string;
    show: boolean;
    sort: boolean;
  }[] {
    const fields = Object.values(fieldData);
    const result = fields.map((item) => {
      const obj = {
        title: item.title,
        field: item.field,
        show: true,
        sort: true,
        type: item?.type || "string",
      };
      return obj;
    });
    return result;
  }

  isValidDate = (dateString: string) => {
    const dateFormat = this.dateFormat();
    return moment(dateString, dateFormat, true).isValid();
  };

  convertToYYYYMMDD = (dateString: string) => {
    if (!dateString) return "";
    const formats = this.dateFormat();

    const date = moment(dateString, formats, true);

    if (date.isValid()) {
      return date.format("YYYYMMDD");
    } else {
      return "";
    }
  };
  transformToArray(data: IColsExcelMap): IColsExcel[] {
    return Object.values(data)
      .sort((a, b) => a.index - b.index) // sắp xếp theo thứ tự index
      .map((item) => ({
        ...item,
      }));
  }

  //  region excel_process
  public excel_process = {
    option: {
      maxCol: 7,
      maxLine: 2000,
      error: [],
    },
    // Khởi tạo thông tin các trường trong excel
    createFieldDataExcel: (
      fields: any[],
      startIndex: number = 1
    ): IColsExcelMap => {
      const map: IColsExcelMap = {};
      fields.forEach((f, i) => {
        map[f.field] = {
          title: f.title || f.field,
          field: f.field,
          show: f.show || true,
          sort: f.sort || true,
          type: f.type || "string",
          index: i + startIndex,
          required: f.required || false,
        };
      });
      console.log("map", map);

      return map;
    },
    returnDataExcelByType: (
      value: string | number,
      type: string = "string"
    ): string | number => {
      if (!value) return "";
      if (type === "string" || type === "type") {
        return typeof value === "string" ? value.trim() : String(value);
      } else if (type === "number") {
        return Number(value) || 0;
      }
      return value;
    },
    readExcel: () => {},
    read: (e: any) => {
      /* read workbook */
      const bstr: string = e.target.result;
      try {
        const wb: XLSX.WorkBook = XLSX.read(bstr, {
          type: "binary",
          cellText: false,
          cellDates: true,
        });
        /* grab first sheet */
        console.log("wb.SheetNames", wb.SheetNames);

        const wsname: string = wb.SheetNames[0];
        const ws: XLSX.WorkSheet = wb.Sheets[wsname];
        return XLSX.utils.sheet_to_json(ws, {
          header: 1,
          raw: false,
          dateNF: "dd/mm/yyyy",
        });
      } catch (e) {
        return false;
      }
    },
    exchangeSize: (value: number): string => {
      if (value < 1024) return value + " Bytes";
      if (value < 1048576) return (value / 1024).toFixed(2) + " KB";
      return (value / 1048576).toFixed(2) + " MB";
    },
    // region validate field
    validateField: (field: any): any => {
      if (!field) return { validate: 0, message: "invalid_field" };

      if (field.required && !field.value) {
        return { validate: 0, message: "invalid_" + field.field || "field" };
      }

      if (
        field.type === "date" &&
        field.required &&
        !this.isValidDate(field.value)
      ) {
        return { validate: 0, message: "invalid_date" };
      }

      if (
        field.type === "type" &&
        (!field.option_type ||
          !field.option_type?.find((item: any) => item.value === field.value))
      ) {
        return { validate: 0, message: field.error_message || "invalid_type" };
      }

      if (field.min_length && field.value.length < field.min_length) {
        return { validate: 0, message: "invalid_min_length_" + field.field };
      }

      if (field.max_length && field.value.length > field.max_length) {
        return { validate: 0, message: "invalid_max_length_" + field.field };
      }

      if (field.type === "number" && (field.min || field.max)) {
        if (field.value < field.min) {
          return { validate: 0, message: "invalid_min_number_" + field.field };
        }
        if (field.value > field.max) {
          return { validate: 0, message: "invalid_max_number_" + field.field };
        }
      }

      return { validate: 1, message: "" };
    },
    renderTypeContent: (value: string | number, option: any[]): string => {
      if (!value) return "";
      const foundItem = option.find((item) => item.value === value);
      if (!foundItem) return "";
      return foundItem["content"] || "";
    },
    //region Map data field
    handleProcessData: (dataField: IColsExcelMap, dataExcel: any[]): any[] => {
      if (!dataExcel || !dataExcel.length) return [];

      return dataExcel.map((item: any[]) => {
        let objResult: any = {
          status: 1,
          statusContent: "valid",
          err_yn: 1,
          err_content: "",
          contentError: "",
        };
        let invalid = false;
        const dataFieldKeys = this.transformToArray(dataField);
        console.log("dataFieldKeys", dataFieldKeys);

        dataFieldKeys.forEach((fieldItem: IColsExcel) => {
          const value: string | number =
            this.excel_process.returnDataExcelByType(
              item[fieldItem["index"]],
              fieldItem["type"]
            );
          objResult[fieldItem["field"]] = value;
          if (fieldItem["type"] === "type")
            objResult["type_content"] = this.excel_process.renderTypeContent(
              value,
              fieldItem["option_type"]
            );
          else if (fieldItem["type"] === "date") {
            objResult[fieldItem.field] = this.convertToYYYYMMDD(`${value}`);
            objResult[fieldItem.field + "_excel"] = value;
          }
          const obj_field = {
            value: value,
            ...fieldItem,
          };

          const validateField = this.excel_process.validateField(obj_field);
          if (!validateField.validate && !invalid) {
            invalid = true;
            objResult["status"] = validateField.validate;
            objResult["statusContent"] = objResult["status"]
              ? "valid"
              : "invalid";
            objResult["err_yn"] = objResult["status"];
            objResult["err_content"] = validateField.message;
            objResult["contentError"] = objResult["err_content"];
          }
        });

        return objResult;
      });
    },
  };
}
