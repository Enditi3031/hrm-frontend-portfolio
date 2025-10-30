import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from "@angular/core";
import { Subscription, timer } from "rxjs";
import { take } from "rxjs/operators";
import { IAlertMessage } from "./alert-action.service";

@Component({
  selector: "app-alert-action",
  templateUrl: "./alert-action.component.html",
  styleUrls: ["./alert-action.component.scss"],
})
export class ComponentAlertAction implements OnInit, OnDestroy {
  constructor() {}

  private subs = new Subscription();

  @Output() e_close = new EventEmitter<boolean>();
  @Input() data: IAlertMessage = {
    message:'',
    title:'',
    type:'success',
    subMessage:''
  };

  ngOnInit(): void {
     this.closePopup();
  }

  ngOnDestroy(): void {
   this.subs.unsubscribe();
  }

  closePopup(): void {
    this.subs.add(
      timer(3000)
        .pipe(take(1))
        .subscribe(() => {
          this.e_close.emit(true);
        })
    );
  }
}
