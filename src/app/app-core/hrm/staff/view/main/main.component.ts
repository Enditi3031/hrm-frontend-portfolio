import { HttpClient } from "@angular/common/http";
import { ThrowStmt } from "@angular/compiler";
import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { isThisHour } from "date-fns";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import {
  Hrm_StaffService,
  IHrmSocialInsurance,
  IStaff,
} from "~/services/api/hrm";
import { DateUtils } from "~/utils";

@Component({
  selector: "app-main-staff",
  styleUrls: ["./main.component.scss"],
  templateUrl: "./main.component.html",
})
export class MainComponent {
  constructor(
    public globals: globals,
    private activatedRoute: ActivatedRoute,

    private alertActionService: AlertActionService,

    private router: Router,
    private http: HttpClient
  ) {}
  frontPreviewUrl: string | ArrayBuffer | null = null;
  backPreviewUrl: string | ArrayBuffer | null = null;
  panelOpenState: boolean;
  previewUrl: string | ArrayBuffer | null = null;
  dataList: IStaff;
  loading = true;
  data: IHrmSocialInsurance[];
  staff: any;
  lastId: number = 0;
  rowTotal: number = 0;
  getAvatar: string = this.globals.urlPostImage.get;
  avatar: string =
    "https://hrm-dev.chips.com.vn/faces/1759390063239_dQgccGK49NdKqUMGhTAG.jpg";
  private subs = new Subscription();
  //hàm thêm ngày vào tên ảnh tránh trùng lặp tên ảnh để lưu vào DB
  handleNameImage(fileName: string): string {
    const today = moment().format("YYYYMMDD");
    return `${today}_${fileName}`;
  }
  //hàm cắt ngày lấy tên ảnh gốc
  getOriginalFileName(dbFileName: string): string {
    // dbFileName dạng: "20250929_1759385672489_GlQ3UgxMkctRctdCs6UP.jpg"
    const parts = dbFileName.split("_");
    parts.shift(); // bỏ phần ngày ở đầu
    return parts.join("_");
  }
  ngOnInit() {
    this.subs.add(
      this.activatedRoute.queryParams.subscribe((params: any) => {
        if (params["item"]) {
          const ob = this.globals.crypto.decrypt(params["item"]);
          this.dataList = JSON.parse(ob);
          console.log("item staff:", this.dataList);
        }
      })
    );
  }
  formatTime(date: string): string {
    if (!date) return "--/--/----";
    return DateUtils.formatDate({ date: date });
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  onFrontSelected(event: any) {
    const file = event.target.files[0];
    // if (file) {
    //   const reader = new FileReader();
    //   reader.onload = (e) => (this.frontPreviewUrl = e.target?.result);
    //   reader.readAsDataURL(file);
    // }
  }

  onBackSelected(event: any) {
    const file = event.target.files[0];
    // if (file) {
    //   const reader = new FileReader();
    //   reader.onload = (e) => (this.backPreviewUrl = e.target?.result);
    //   reader.readAsDataURL(file);
    // }
  }
  async onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    console.log("file: ", file);
    console.log("filename: ", file.name);
    const resized = await this.resizeImage(file);

    console.log("File sau khi nén:", resized, resized.size / 1024, "KB");
    // Preview ảnh
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result;
      console.log("preview", this.previewUrl);
    };
    reader.readAsDataURL(resized);

    // Chuyển ảnh thành base64
    const baseReader = new FileReader();
    console.log("baseReader: ", baseReader);
    baseReader.onload = () => {
      const base64String = (baseReader.result as string).split(",")[1]; // lấy chuỗi sau "base64,"
      console.log("base64: ", base64String);
      const dataReqImg = {
        imgType: "jpg",
        image_data: base64String,
        size: resized.size,
        encodeType: "base64",
      };
      console.log("dataReqImg", dataReqImg);
      // Upload lên API
      this.uploadImage(dataReqImg);
    };

    baseReader.readAsDataURL(resized);
  }

  uploadImage(dataReqImg: any) {
    const url = this.globals.urlPostImage.post;

    this.http.post(url, dataReqImg).subscribe({
      next: (res: any) => {
        this.alertActionService.success("UPLOAD IMAGE SUCCESS");
        console.log("Upload success:", res);
        const nameImg = res.data.imageName;
        Hrm_StaffService.update$(
          {
            id: this.dataList.id,
            //code: this.dataList.code,
            name: this.dataList.name,
            email: this.dataList.email,
            phone: this.dataList.phone,
            idNo: this.dataList.idNo,
            idNoIssuedDate: this.dataList.idNoIssuedDate,
            idNoPlace: this.dataList.idNoPlace,
            birthday: this.dataList.birthday,
            gender: this.dataList.gender,
            avatar: nameImg,
            address: this.dataList.address,
            note: this.dataList.note,
            startWorkingDate: this.dataList.startWorkingDate,
            actualWorkingDate: this.dataList.actualWorkingDate,
            department_id: this.dataList.departmentId,
            position_id: this.dataList.positionId,
            accountBank: this.dataList.accountBank,
            numberBank: this.dataList.numberBank,
            brandBank: this.dataList.brandBank,
            bankId: this.dataList.bankId,
            face_img: nameImg,
          },
          this.alertActionService
        )
          .pipe(
            take(1),
            finalize(() => {
              //this.loadingBrn = false;
            })
          )
          .subscribe((res) => {});
        // this.alertActionService.success('UPLOAD IMAGE SUCCESS')
        // console.log("Upload success:", res);
      },
      error: (err) => {
        this.alertActionService.error("UPLOAD IMAGE SUCCESS", err);
        console.error("Upload error:", err);
      },
    });
  }
  resizeImage(file: File, maxSizeKB: number = 190): Promise<File> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event: any) => {
        const img = new Image();
        img.src = event.target.result;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");

          // scale nhỏ lại giữ nguyên tỉ lệ
          const scale = Math.sqrt((maxSizeKB * 1024) / file.size);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;

          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);

          // chuyển thành base64 với chất lượng 0.8 (JPEG)
          canvas.toBlob(
            (blob) => {
              if (!blob) return reject("Resize thất bại!");
              resolve(new File([blob], file.name, { type: "image/jpeg" }));
            },
            "image/jpeg",
            0.8 // chất lượng nén (0 ~ 1)
          );
        };
      };
      reader.onerror = (err) => reject(err);
    });
  }
}

//
