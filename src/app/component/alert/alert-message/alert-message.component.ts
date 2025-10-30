import { Component, Input, OnInit } from "@angular/core";

@Component({
  selector: "component-alert-message",
  templateUrl: "./alert-message.component.html",
  styleUrls: ["./alert-message.component.scss"],
})
export class ComponentAlertMessage implements OnInit {
  @Input() message = "";
  @Input() type = "success";
  constructor() { }
  ngOnInit() { }
}
