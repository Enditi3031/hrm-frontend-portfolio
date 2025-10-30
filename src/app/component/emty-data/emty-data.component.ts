import { Component, Input, OnInit } from "@angular/core";

@Component({
  selector: "component-emty-data",
  templateUrl: "./emty-data.component.html",
  styleUrls: ["./emty-data.component.scss"],
})
export class EmtyDataComponent implements OnInit {
  @Input() content = "emptyData";
  constructor() {}

  ngOnInit(): void {}
}
