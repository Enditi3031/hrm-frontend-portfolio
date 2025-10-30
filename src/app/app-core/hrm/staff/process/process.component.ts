
import { Component, OnInit } from "@angular/core";
import * as moment from "moment";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { FileBusiness, FilePath, genderList } from "~/utils";
import { TranslateService } from "@ngx-translate/core";
import {
  Hrm_StaffService,
  IParamInsertStaff,
  IStaff,
} from "~/services/api/hrm";
import { uploadFileService } from "~/services/upload.service";
import { MatDialog } from "@angular/material/dialog";
import { PopupFile } from "~/component/input/input-file/popup-file/popup-file.component";
import { Hrm_PromoHistoryService } from "~/services/api/hrm/promo_history.service";
import { Hrm_PositionService } from "~/services/api/hrm/position.service";
import { HttpClient } from "@angular/common/http";
@Component({
  selector: "app-process",
  templateUrl: "./process.component.html",
  styleUrls: ["./process.component.scss"],
})
export class ProcessComponent implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    private activatedRoute: ActivatedRoute,
    private translateService: TranslateService,
    private alertActionService: AlertActionService,
    public dialog: MatDialog,
    private router: Router,
    private http: HttpClient
  ) {}

  private subs = new Subscription();
  //file = new uploadFileService();

  oldPositionId: number | null = null;
  oldPositionName: string = "";
  positionList: any[] = [];
  loading = false; //Kiểm tra biến này để loading trang khi gọi dữ liệu
  loadingBrn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
  formGroup: FormGroup;
  id: number = 0;
  dataStaff: IStaff;
  previewUrl: string | ArrayBuffer | null = null;
  resizedFile: File | null = null;
  readonly genderList = genderList;
  getImg = this.globals.urlPostImage.get;

  imgUpload: string;
  // các hàm xử lý ảnh
  async onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    console.log("file: ", file);
    console.log("filename: ", file.name);
    const resized = await this.resizeImage(file);
    this.resizedFile = resized;
    console.log("File sau khi nén:", resized, resized.size / 1024, "KB");
    // Preview ảnh
    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result;
      console.log("preview", this.previewUrl);
    };
    reader.readAsDataURL(resized);

    // Chuyển ảnh thành base64
    // const baseReader = new FileReader();
    // console.log("baseReader: ", baseReader);
    // baseReader.onload = () => {
    //   const base64String = (baseReader.result as string).split(",")[1]; // lấy chuỗi sau "base64,"
    //   console.log("base64: ", base64String);
    //   const dataReqImg = {
    //     imgType: "jpg",
    //     image_data: base64String,
    //     size: resized.size,
    //     encodeType: "base64",
    //   };
    //   console.log("dataReqImg", dataReqImg);
    //   // Upload lên API
    //   this.uploadImage(dataReqImg);
    // };

    // baseReader.readAsDataURL(resized);
  }

  // uploadImage(dataReqImg: any) {
  //   const url = this.globals.urlPostImage.post;

  //   this.http.post(url, dataReqImg).subscribe({
  //     next: (res: any) => {
  //       console.log("Upload success:", res);
  //       this.alertActionService.success("upload ảnh thành công");
  //       this.imgUpload = res.data.imageName;
  //       // cập nhật lại giá trị cho form
  //       this.formGroup.patchValue({
  //         face_img: this.imgUpload,
  //       });
  //     },
  //     error: (err) => {
  //       this.alertActionService.warning("upload ảnh thất bại");
  //       console.error("Upload error:", err);
  //     },
  //   });
  // }
  uploadImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = (reader.result as string).split(",")[1];
        const dataReqImg = {
          imgType: "jpg",
          image_data: base64String,
          size: file.size,
          encodeType: "base64",
        };

        this.http.post(this.globals.urlPostImage.post, dataReqImg).subscribe({
          next: (res: any) => {
            console.log("Upload success:", res);
            this.alertActionService.success("upload ảnh thành công");
            resolve(res.data.imageName); // trả về tên ảnh
          },
          error: (err) => {
            this.alertActionService.warning("upload ảnh thất bại");
            console.error("Upload error:", err);
            reject(err);
          },
        });
      };
      reader.readAsDataURL(file);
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

          // chuyển thành base64 với chất lượng 0.8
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

  // END xử lý ảnh-------------------------------------------
  //load tên chức vụ
  loadPositions() {
    Hrm_PositionService.get_list$(
      {
        lastId: 999999999999999999,
        keySearch: "",
        start_date: "",
        end_date: "",
      },
      this.alertActionService
    )
      .pipe(take(1))
      .subscribe((res) => {
        this.positionList = res.data || [];
      });
  }

  ngOnInit() {
    this.loadPositions();
    this.subs.add(
      this.activatedRoute.queryParams.subscribe((params: any) => {
        if (params && params.id) {
          this.id = +this.globals.crypto.decrypt(params.id);
          this.getById();
          console.log("item staff:", this.getById());
        } else {
          this.fmInfoConfig({});
        }
      })
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  fmInfoConfig(item: Partial<IStaff>) {
    const config: IParamInsertStaff<any, any> = {
      code: [item.code || "", Validators.required],
      name: [item.name || "", Validators.required],
      email: [item.email || ""],
      phone: [item.phone || ""],
      address: [item.address || ""],
      gender: [item.gender || "1"],
      startWorkingDate: [item.startWorkingDate || moment().format("YYYYMMDD")],
      actualWorkingDate: [
        item.actualWorkingDate ||
          moment(item.startWorkingDate)
            .add(1, "month")
            .startOf("month")
            .format("YYYYMMDD"),
      ],
      avatar: [item.avatar || ""],
      idNo: [item.idNo || ""],
      idNoIssuedDate: [item.idNoIssuedDate || ""],
      idNoPlace: [item.idNoPlace || ""],
      birthday: [item.birthday || ""],
      note: [item.note || ""],
      department_id: [item.departmentId || 0],
      position_id: [item.positionId || 0],
      bankId: [item.bankId || 0],
      accountBank: [item.accountBank || ""],
      numberBank: [item.numberBank || ""],
      brandBank: [item.brandBank || ""],
      face_img: [this.imgUpload || item.face_img || ""],
    };
    this.formGroup = this.fbInfo.group(config);
    this.loading = false;
    if (!item.code) {
      this.generateStaffCode();
    }
  }
  //============================DOM EVENT FUNCTION============================
  onUpdate = (id: number) => {
    this.router.navigate(["/hrm/staff/update"], {
      queryParams: {
        id: `${this.globals.crypto.encrypt(id)}`,
      },
    });
  };

  async submit() {
    const value = this.formGroup.getRawValue();

    this.loadingBrn = true;
    if (this.resizedFile) {
      const imageName = await this.uploadImage(this.resizedFile);
      value.face_img = imageName; // cập nhật ảnh mới
    } else {
      // Không có ảnh mới
      if (this.id) {
        // Update → giữ ảnh cũ
        value.face_img = this.dataStaff.face_img || "";
      } else {
        // Insert → để rỗng
        value.face_img = "";
      }
    }
    console.log("value", value);
    console.log("face_img", value.face_img);
    if (!this.id) {
      Hrm_StaffService.insert$({ ...value }, this.alertActionService)
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBrn = false;
          })
        )
        .subscribe((res) => {
          this.onUpdate(res.data.id);
        });
    } else {
      const prevPositionId = this.oldPositionId; // id cũ đã lưu khi getById
      const prevPositionName = this.oldPositionName; // tên cũ nếu có
      const nextPositionId = value.position_id; // id mới người dùng chọn

      Hrm_StaffService.update$(
        { ...value, id: this.id },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBrn = false;
          })
        )
        .subscribe((res) => {
          if (prevPositionId !== nextPositionId) {
            // Nếu có sự thay đổi chức vụ
            // Tìm tên chức vụ mới dựa trên id
            const nextPos = this.positionList.find(
              (p) => p.id === nextPositionId
            );
            const nextPositionName = nextPos
              ? nextPos.name
              : String(nextPositionId);

            console.log(
              `Position changed: ${prevPositionName} (${prevPositionId}) → ${nextPositionName} (${nextPositionId})`
            );

            Hrm_PromoHistoryService.insert$(
              {
                hrm_staff_id: this.id,
                promotion_date: moment().format("YYYYMMDD"),
                old_position: prevPositionName || String(prevPositionId),
                new_position: nextPositionName || String(nextPositionId),
                promotion_type: "Chuyển vị trí",
                note: value.note || "",
              },
              this.alertActionService
            )
              .pipe(take(1))
              .subscribe(() => {
                this.getById();
              });
          }
        });
    }
  }

  //============================== GET ACCOUNT ===============================
  getById(): void {
    if (!this.id) return;
    Hrm_StaffService.get_by_id$({ id: this.id }, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataStaff = res.data;
        this.fmInfoConfig(res.data);
        console.log("dataStaff", this.dataStaff);
        this.oldPositionId = res.data.positionId ?? 0;
        this.oldPositionName = (res.data as any).positionName ?? "";
      });
  }
  //============================== GET NumberYear ===============================

  numberYear = {
    data: <any[]>[],
    total: 0,
    lastId: 999999999999999,
    params: <any>{},
  };
  onPopup() {
    const dialogRef = this.dialog.open(PopupFile, {
      data: {
        message: "alertDeleteAccount",
        action: "delete",
        params: {
          titleMessage: "",
          name: "",
        },
        icon: "question_mark",
      },
    });
  }

  // ============================== GENERATE STAFF CODE ===============================
  generateStaffCode(): void {
    const currentYear = moment().format("YYYY");

    // Gọi API lấy danh sách nhân viên để tìm mã cao nhất (nếu có API)
    Hrm_StaffService.get_list$(
      {
        lastId: 999999999999,
        keySearch: "",
        start_date: "",
        end_date: "",
      },
      this.alertActionService
    )
      .pipe(take(1))
      .subscribe((res) => {
        const list = res.data || [];
        // Lọc các mã dạng NV{năm}{số}
        const pattern = new RegExp(`^NV${currentYear}(\\d+)$`);
        const numbers = list
          .map((x: any) => {
            const match = x.code?.match(pattern);
            return match ? parseInt(match[1], 10) : 0;
          })
          .filter((x) => x > 0);

        const nextNumber = numbers.length > 0 ? Math.max(...numbers) + 1 : 1;
        const newCode = `NV${currentYear}${nextNumber
          .toString()
          .padStart(3, "0")}`;

        // Gán mã này vào form nhưng vẫn cho phép người dùng sửa
        this.formGroup.patchValue({ code: newCode });
      });
  }
}
