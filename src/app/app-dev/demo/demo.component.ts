import { Component, OnInit, Self } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import * as moment from "moment";
import { NumberUtils } from "~/utils";

import { IO } from "~/utils/sendRequest";
declare let CodeMirror: any;

@Component({
  selector: "app-demo",
  templateUrl: "./demo.component.html",
})
export class DemoComponent implements OnInit {
  fmInfo: FormGroup;
  editor: any;
  constructor(
    // @Self() public fmInfo: FormGroup,
    private fbInfo: FormBuilder
  ) {
    this.fmInfoConfig();
  }

  ngOnInit() { }
  keyup = (e: any) => console.log(e);


  fmInfoConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};

    const config: any = {
      o_1: [item.o_1 ? item.o_1 : "", [Validators.required]],

      o_2: [item.o_2 ? item.o_2 : 0, [Validators.required, Validators.min(2)]],

      o_3: [item.o_3 ? item.o_3 : "", [Validators.required]],

      o_4: [item.o_4 ? item.o_4 : "20230704"],

      o_5: [item.o_5 ? item.o_5 : 0],

      o_6: [item.o_6 ? item.o_6 : ""],

      o_7: [item.o_7 ? item.o_7 : "", [Validators.required, Validators.email]],

      o_8: [item.o_8 ? item.o_8 : ""],
    };

    this.fmInfo = this.fbInfo.group(config);
  }

  submit = () => {
    console.log(this.fmInfo.value, this.fmInfo.valid);
  };

  sendParams: any = "";

  items: any = "";
  itemNumber: any = "";
  itemJSON: any = "";
  log: string;
  serviceGetList: any = {
    biz: "acounting",
    object: "delivery_notes_detail",
    functNm: "insert",
  };

  map: string = '';



  addJSON = () => {
    this.map = '';
    this.sendParams = JSON.parse(this.itemJSON);
    (this.itemJSON = ""), (this.log = JSON.stringify(this.sendParams));
  };

  mapJSON = () => {
    // Đầu vào là một chuỗi JSON
    let item: string = this.itemJSON;
    item = item.replace(/;/g, ',');
    item = item.replace(/\?/g, '');
    item = item.replace(/string|number/g, 'vuandua');

    const array = item.split('vuandua');
    console.log('d', array);

    this.map = array.reduce((result, item, index) => {
      return result + item + (index >= array.length - 1 ? '' : ` item.o_${index + 1} `);
    }, '')

    console.log('mapped result:', this.map);
    console.log('mapped result:', this.map);

  }


  removeParams = () => {
    this.sendParams = "";
    (this.log = JSON.stringify(this.sendParams));
  };


  loading = false;

  // test api

  sendTest() {
    this.loading = true;
    const params = [17, 7];
    this.message.params = JSON.stringify(params);
    IO.sendRequest(
      this.serviceGetList,
      params,
      this.callBack,
      true,
      this.timeOutFunct
    );
  }
  message = {
    err: false,
    message: "Chưa có",
    data: "Chưa có",
    params: "",
  };
  callBack = (requestInfo: any, result: any) => {
    this.loading = false;
    if (+result["proc_status"] == 1) {
      // Xử lý thành công
      this.message.err = false;
      this.message.message = result["proc_message"];
      this.message.data = `${result["proc_data"]["rows"]}`;
    } else {
      this.message.err = true;
      this.message.message = result["proc_message"];
      this.message.data = `${result["proc_data"]["rows"]}`;
    }
  };
  timeOutFunct = (result: any) => {
    this.loading = false;
    this.message.err = true;
    this.message.message = "timeOutFunct: " + `${result}`;
    this.message.data = `${result["proc_data"]["rows"]}`;
  };
  // end test API

  send = () => {

    this.message = {
      err: true,
      message: "Đang gửi request",
      data: "",
      params: this.log,
    };

    IO.sendRequest(
      this.serviceGetList,
      this.sendParams,
      this.callBackSubmit,
      true
    );
  };

  callBackSubmit = (requestInfo: any, result: any) => {
    const data = JSON.stringify(result["proc_data"]["rows"]);
    const message = result["proc_message"];
    this.message = {
      err: result["proc_status"] == 1,
      message: message,
      data: data,
      params: this.log,
    };
  };
}


