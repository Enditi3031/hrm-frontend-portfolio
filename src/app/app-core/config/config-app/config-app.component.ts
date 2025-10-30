import { IFile } from '~/services/api';
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { uploadFileService } from "~/services/upload.service";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { concatMap, finalize, take } from "rxjs/operators";
import { Subject, of } from "rxjs";
import { Config_ConfigAppService } from "~/services/api/config/config_app.service";
import { FileBusiness, FilePath } from "~/utils";

@Component({
  selector: "app-config-app",
  templateUrl: "./config-app.component.html",
})
export class ConfigAppComponent implements OnInit {
  public id: number = 1;
  public fm: FormGroup;
  public loading = true;
  public loadingBtn = false;
  public logo = new uploadFileService();
  public shortcut = new uploadFileService();
  constructor(
    public globals: globals,
    public fmBuilder: FormBuilder,
    private alertActionService: AlertActionService
  ) { }

  ngOnInit() {
    this.getById();
  }

  getById = () => {
    Config_ConfigAppService.get_by_id$({ id: this.id }, this.alertActionService)
      .pipe(take(1), finalize(() => {
        this.loading = false;
      }))
      .subscribe((res) => {
        localStorage.setItem('formData', JSON.stringify(res.data)); // Lưu trữ dữ liệu vào local storage
        this.fmConfig(res.data);
      })
  };

  fmConfig(item: any = "") {
    item = item && typeof item === "object" ? item : { status: 1 }; // Sử dụng dữ liệu đã lưu trữ nếu có
    const config = {
      title: [item.title || "", [Validators.required]],
      description: [item.description || ""],
    };
    this.fm = this.fmBuilder.group(config);
    // const logo = {
    //   path: this.globals.apiUploadPath.app,
    //   type:1,
    //   data: {
    //     name: item.logo,
    //     link: item.logo,
    //     src: item.logo ? this.globals.apiUploadFile.get + this.globals.apiUploadPath.app + item.logo : null,
    //   },
    // };
   // this.logo._ini(logo);
    this.logo._file({
        file: {
          id: 0,
          name: item.logo || '',
          file_path: item.logo || '',
          type: FileBusiness.app,
          extension: '',
          mime: '',
          size: 0,
          path: FilePath.app,
        },
        type: 'image',
        path: FilePath.app,
        business: FileBusiness.app,
      })
    // const shortcut = {
    //   path: this.globals.apiUploadPath.app,
    //   type:1,
    //   data: {
    //     name: item.shortcut,
    //     link: item.shortcut,
    //     src: item.shortcut ? this.globals.apiUploadFile.get + this.globals.apiUploadPath.app + item.shortcut : null,
    //   },
    // };
    
   // this.shortcut._ini(shortcut);
   this.shortcut._file({
    file: {
      id: 0,
      name: item.shortcut || '',
      file_path: item.shortcut || '',
      type: FileBusiness.app,
      extension: '',
      mime: '',
      size: 0,
      path: FilePath.app,
    },
    type: 'image',
    path: FilePath.app,
    business: FileBusiness.app,
  })
  }
  // =================================================================
  onSubmit = () => {
    if (this.fm.valid && !this.loadingBtn) {
      this.loadingBtn = true;
      const data = this.fm.value;
      if (this.id > 0) {
        this.update(data);
      } else {
        console.error("No ID available for update");
      }
    }
  };

  update = (data: any) => {
    const $subscribe = new Subject<any>();
    let count = 0;
    const logo = this.logo._get(true);
    const shortcut = this.shortcut._get(true);
    // Check if there are new logo and shortcut files to upload
    if (logo.add?.length > 0) {
      this.globals
        .postUpload(logo.add[0], logo.path)
        .pipe(take(1))
        .subscribe((resp: any) => {
          $subscribe.next({ key: "logo", value: resp });
        });
      count++;
    }
    if (logo.old?.length > 0) {
      data.logo = logo.old[0].name
    }
    if (shortcut.add?.length > 0) {
      this.globals
        .postUpload(shortcut.add[0], shortcut.path)
        .pipe(take(1))
        .subscribe((resp: any) => {
          $subscribe.next({ key: "shortcut", value: resp });
        });
      count++;
    }
    if (shortcut.old?.length > 0) {
      data.shortcut = shortcut.old[0].name
    }

    let index = 0;
    $subscribe
      .pipe(
        take(count),
        concatMap((res) => {
          return of(res);
        })
      )
      .subscribe((resp: any) => {
        switch (resp.key) {
          case "logo":
            data.logo = resp.value.data.fileName || "";
            break;
          case "shortcut":
            data.shortcut = resp.value.data.fileName || "";
            break;
          default:
            break;
        }
        index++;
        index == count ? this.sendUpdate(data) : false;
      });
    count == 0 ? this.sendUpdate(data) : false;
  };

  sendUpdate = (data: any) => {
    const sendParams = {
      name: "",
      tax_code: "",
      phone: "",
      email: "",
      address: "",
      title: data.title,
      description: data.description,
      logo: data.logo || "",
      shortcut: data.shortcut || "",
      id: this.id,
    };
    Config_ConfigAppService.update$(sendParams, this.alertActionService)
      .pipe(take(1), finalize(() => { this.loadingBtn = false; })).subscribe((res) => { })
  };
}