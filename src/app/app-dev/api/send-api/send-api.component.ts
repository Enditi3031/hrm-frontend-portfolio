import { Component, OnInit, Input } from "@angular/core";
import { SendSocketService } from "../../../services/api/send_socket.service";
import { AlertActionService } from "~/component/alert";
import { finalize, take } from "rxjs/operators";

@Component({
   selector: "config-send-api",
   templateUrl: "./send-api.component.html",
   styleUrls: ["./send-api.component.scss"],
})
export class SendApiComponent implements OnInit {
   @Input() biz: ''
   @Input() object: ''
   @Input() functNm: ''
   readonly SendSocketService = SendSocketService
   constructor(
      private alertActionService: AlertActionService,
   ) { }
   ngOnInit() { }
   ngOnDestroy(): void { }
   query: string = JSON.stringify({
      "lastId": 999999999,
      "keySearch": "%%"
   }, null, 2)
   codeMirrorOptions: any = {
      mode: "application/json",
      smartIndent: true,
      lineWrapping: false,
      extraKeys: { "Ctrl-Space": "autocomplete" },
      gutters: ["CodeMirror-linenumbers", "CodeMirror-foldgutter"],
      lint: true,
      lineNumbers: true,         // Hiển thị số dòng
      matchBrackets: true,       // Đánh dấu cặp dấu ngoặc
      autoCloseBrackets: true,   // Tự động đóng ngoặc
      theme: 'dracula',          // Chủ đề (có thể đổi thành "material", "monokai", "eclipse")
      tabSize: 2,                // Kích thước tab
      indentWithTabs: false      // Sử dụng khoảng trắng thay vì tab
   };

   response: string = ``

   send = () => {
      let data = JSON.parse(this.query)
      if (this.biz == '' || this.object == '' || this.functNm == '') return
      SendSocketService.send$({
         service: { biz: this.biz, object: this.object, functNm: this.functNm },
         params: Object.values(data),
         alertActionService: this.alertActionService
      }).pipe(take(1), finalize(() => { })
      ).subscribe(
         (value) => {
            this.response = JSON.stringify(value, null, 2)
         },
         (err) => {
            this.response = JSON.stringify(err, null, 2)
         }
      )
   }
}
