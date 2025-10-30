import { Injectable } from "@angular/core";
import { Subject, Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class ScreenListPermissionService {
  private readonly $reload_data = new Subject<boolean>();
  reload_data$ = this.$reload_data.asObservable();

  reload(): void {
    this.$reload_data.next(true);
  }
}
