import { Injectable } from "@angular/core";
import { Subject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class AlertActionService {
  warning(arg0: string) {
    throw new Error("Method not implemented.");
  }
  showWarning(arg0: string) {
    throw new Error("Method not implemented.");
  }
  showError(arg0: string) {
    throw new Error("Method not implemented.");
  }
  constructor() { }

  private readonly $message = new Subject<IAlertMessage>();

  message$ = this.$message.asObservable();

  warn(title: string, message: string, subMessage?: string): void {
    this.$message.next({
      type: "warn",
      message: message,
      title: title,
      subMessage: subMessage || ''
    });
  }

  insertError(message: string): void {
    this.$message.next({
      type: "error",
      message: message,
      title: "add",
    });
  }

  insertSuccess(message: string): void {
    this.$message.next({
      type: "success",
      message: message,
      title: "add",
    });
  }

  updateError(message: string): void {
    this.$message.next({
      type: "error",
      message: message,
      title: "update",
    });
  }

  updateSuccess(message: string): void {
    this.$message.next({
      type: "success",
      message: message,
      title: "update",
    });
  }

  deleteError(message = "deleteErrorMessage"): void {
    this.$message.next({
      type: "error",
      message: message,
      title: "delete",
    });
  }

  deleteSuccess(message = "deleteSuccessMessage"): void {
    this.$message.next({
      type: "success",
      message: message,
      title: "delete",
    });
  }

  success(message: string, title = ""): void {
    this.$message.next({
      type: "success",
      message: message,
      title: title || "success",
    });
  }

  error(message: string, title = "error"): void {
    this.$message.next({
      type: "error",
      message: message,
      title: title,
    });
  }
  errorTimeout(
    message = "alertTimeout",
    title = "titleTimeout"
  ): void {
    this.$message.next({
      type: "error",
      message: message,
      title: title,
    });
  }

}

export interface IAlertMessage {
  type: "warn" | "success" | "error";
  message: string;
  title: string;
  subMessage?: string
}
