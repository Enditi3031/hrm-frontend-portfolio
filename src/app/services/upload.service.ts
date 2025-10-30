import { Injectable } from "@angular/core";
import { IFile } from "./api";
import { FileBusiness, FilePath, FileUtils } from "~/utils";
@Injectable()
export class uploadFileService {
  public type: number = 1; //1: image 2:file;
  public multiple: boolean = false;
  public sizeMax: number = 1024 * 1024 * 1024;
  public business: FileBusiness;
  public path: FilePath;

  public action: boolean = false;
  public data: any = [];
  public del: any = [];

  public limit = 10;

  public allowed_types: any = {
    image: ["image/png", "image/jpeg"],
    pdf: ["application/pdf"],
    word: [
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ],
    csv: ["application/vnd.ms-excel"],
    excel: [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ],
  };
  public allowed_types_certification = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ];
  public typeFile = [
    "image/png",
    "image/jpeg",
    "application/pdf",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "image/jpg",
    "application/msword",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ];
  public message = {
    mesErrType: "Format invalid image or invalid type.",
    mesErrSize: "The file size is too large. Please check again. Max size :",
    quesDel: "Have you sure you want to delete this file?",
    errFileLength: (n: number) => `Only up to ${n} files can be selected.`,
  };
  _ini(option: {
    hasOwnProperty: (arg0: string) => any;
    type: number;
    multiple: boolean;
    path: FilePath;
    limit: number;
    sizeMax: number;
    data: any;
  }) {
    this.type = option.hasOwnProperty("type") ? option.type : this.type;

    this.multiple =
      option.hasOwnProperty("multiple") && option.multiple == true
        ? true
        : false;
    this.path = option.hasOwnProperty("path") ? option.path : this.path;
    this.sizeMax =
      option.hasOwnProperty("sizeMax") && !isNaN(option.sizeMax)
        ? option.sizeMax
        : this.sizeMax;
    this.limit =
      option.hasOwnProperty("limit") && !isNaN(option.limit)
        ? option.limit
        : this.limit;
    let data = option.hasOwnProperty("data") ? option.data : "";
    if (this.multiple == false) {
      this.data[0] = {
        ...data,
        src: data.src || null,
        path: this.path,
        type: "",
        encodeType: "",
        action: 0,
        time: data.time || "",
        link: data.link,
      };
    }

    if (this.multiple && data.length > 0) {
      this.data = [...data];
    }

  }



  _file(data: {
    file: IFile | IFile[] | null,
    type: 'image' | 'file',
    path: FilePath,

    business: FileBusiness,
    sizeMax?: number;
    limit?: number;
    multiple?: boolean;
  }) {
    this.type = data.type == 'image' ? 1 : 2;
    this.path = data.path;
    this.business = data.business;
    this.limit = data.limit || 10;

    this.sizeMax = data.sizeMax | 1024 * 1024 * 1024;

    if (Array.isArray(data.file) || data.multiple) {
      this.multiple = true;

      if (Array.isArray(data.file)) this.data = (data.file || []).map((item) => {
        return {
          ...item,
          path: this.path,
          action: 0,
          business: this.business,
        }
      });


    } else {
      this.multiple = false;
      this.data[0] = {
        ...(data?.file || {}),
        path: this.path,
        business: data.business,
        type: this.type,
        encodeType: "",
        action: 0,
        link: data?.file?.file_path || '',
        src: FileUtils.formatLink(data.file),
      };
    }
  }


  _add(file: IFile) {
    this.data.push(file);
  }

  _get(skip: any = "") {
    let item = {
      del: this.del,
      add: <any>[],
      old: <any>[],
      path: this.path,
      multiple: this.multiple,
    };

    for (var i = 0; i < this.data.length; i++) {
      if (this.data[i].action !== 0) {
        item.add.push({
          ...this.data[i],
          name: this.data[i].name,
          file_data: this.data[i].src,
          size: this.data[i].size,
          fileType: this.data[i].type,
          encodeType: this.data[i].encodeType,
        });
      }
      if (this.data[i].action == 0) {
        item.old.push(this.data[i]);
      }
    }

    return item;
    // return skip != "" && skip == true ? item : JSON.stringify(item);
  }

  _del(position: number, key: any = null): void {
    let yn = confirm(this.message.quesDel);

    if (yn == true) {
      this.del.push(this.data[position]);

      if (this.multiple == false) {
        this.data[0] = {
          src: null,
          name: null,
          path: this.path,
          action: 0,
          size: 0,
          type: 1,
        };
      } else {
        this.data.splice(position, 1);
      }
    }
  }

  _change = (e: { target: { parentNode: { parentNode: any } } }, item: any) => {
    if (Object.keys(item).length == 0) {
      item["selected"] = true;
    }

    let pr = e.target.parentNode.parentNode;

    let txt = pr.querySelector("input[type='file']");

    if (!txt || txt == null) {
      txt = pr.parentNode.querySelector("input[type='file']");
    }

    if (txt) {
      txt.setAttribute("accept", this.allowed_types);

      txt.removeAttribute("multiple");

      if (this.multiple == true) {
        txt.setAttribute("multiple", true);
      }

      txt.click();
    }
  };

  _onchange = async (e: any) => {
    let files = e.target.files;

    const readerPromises: Promise<any>[] = [];
    if (files.length + this.data.length > this.limit) {

      alert(this.message.errFileLength(this.limit));
    }

    if (files.length > 0 && files.length + this.data.length <= this.limit) {
      // Upload nhiều files
      if (this.multiple === true) {
        for (let i = 0; i < files.length; i++) {
          let file = files[i];

          const readerPromise = new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e: any) => {
              let item: any = {
                src: null,
                name: null,
                path: this.path,
                size: 0,
                type: "",
                encodeType: null,
                action: 0,
                localUrl: "",
              };

              item.type = file.type;
              item.name = file.name;
              item.size = file.size;
              item.encodeType = this.type == 1 ? "base64" : null;
              item["src"] = reader.result;
              item.action = 1;
              item.localUrl = URL.createObjectURL(file) || "";

              resolve(item);
            };

            if (file) {
              reader.readAsBinaryString(file);
            }
          });

          readerPromises.push(readerPromise);
        }

        const resultItems = await Promise.all(readerPromises);
        for (const item of resultItems) {
          await this._onPush(item.src, item, item.localUrl || "");
        }
      }

      // upload single file
      if (this.multiple == false) {
        let reader = new FileReader();
        let file = files[0];
        reader.onload = (e: any) => {
          let item = this.data[0] || {
            src: null,
            name: null,
            path: this.path,
            size: 0,
            type: "",
            encodeType: null,
            action: 0,
            localUrl: "",
          };

          if (item.name && item.name.length > 0) {
            this.del.push(item);
          }

          item.type = file.type;
          item.name = file.name;
          item.size = file.size;
          item.encodeType = this.type == 1 ? "base64" : null;
          item.src = reader.result;
          item.action = 1;
          item.localUrl = URL.createObjectURL(file) || "";
          this._onPush(item.src, file, item.localUrl || "");
        };

        if (file) {
          // this.type == 1
          //   ? reader.readAsDataURL(file)
          //   : reader.readAsBinaryString(file);
          reader.readAsBinaryString(file);
        }
      }
    }
  };

  _onPush(
    src: string | ArrayBuffer | null,
    file: { type: string; size: number; name: any; localUrl: any },
    localUrl?: any
  ) {
    if (this.allowed_types_certification.includes(file.type)) {
      if (this.sizeMax != null && this.sizeMax < file.size) {
        alert(this.message.mesErrSize + this.sizeMax);
      } else {
        let item: any = {};

        if (this.action == true) {
          this.del.push(this.data[0]["name"]);
        }

        item.size = file.size;

        item.name = file.name;

        item.src = src;

        item.type = file.type;
        item.localUrl = localUrl || "";

        item.extension = this.getExtension(file.name);

        if (this.multiple == true) {
          this.data.push(item);
        } else {
          this.data = [item];
        }
      }
    } else {
      alert(this.message.mesErrType);
    }
  }

  getExtension(name:string): string {
    const lastDotIndex = (name || '').lastIndexOf('.');
    if (lastDotIndex === -1 || lastDotIndex === 0) return ''; 
    return name.substring(lastDotIndex + 1);

  }

  _checkType(type: string): boolean {
    let skip: boolean = false;
    switch (this.type) {
      case 1:
        skip = this.allowed_types.image.some((x: string) => x == type);
        break;
      case 2:
        skip = this.typeFile.some((x) => x == type);
        break;
      default:
        skip = false;
        break;
    }
    return skip;
  }
  _exchangeSize(value: number) {
    /**
     * 1 KB = 1024 Bytes
     * 1 MB = 1048576 Bytes (1024 * 1024 = 1048576)
     */

    if (value < 1024) {
      return value + "Bytes";
    } else if (value < 1048576) {
      return (value / 1024).toFixed(2) + "KB";
    } else {
      return (value / 1048576).toFixed(2) + "MB";
    }
  }
}
