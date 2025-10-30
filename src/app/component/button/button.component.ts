import {
  AfterContentInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  Renderer2,
  TemplateRef,
} from "@angular/core";
import { Router } from "@angular/router";
import { globals } from "~/common-globals";

@Component({
  selector: "component-button",
  templateUrl: "./button.component.html",
  styleUrls: ["./button.component.scss"],
})
export class ComponentButton implements OnInit, AfterContentInit {
  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef,
    private globals: globals,
    private router: Router
  ) {}

  @Input() label = "back";
  @Input() action = "";
  @Input() type = "";
  @Input() tooltip = "";
  @Input() icon = "";
  @Input() color = "";
  @Input() class = "primary border w-100";
  @Input() colorBtn = "primary";
  @Input() disabled = false;
  @Input() fullWidth = false;
  @Input() loading = false;
  @Input() iconRight = "";
  @Input() numberMatBadge: any;
  @Input() active = true;
  @Output() e_click = new EventEmitter<boolean>();
  @Input() width = "";
  @Input() position = "";
  @Input() templates_menu: TemplateRef<any> | null = null;
  colorConfig: any = {
    green: "#28a745",
    info_1: "#a7dddd",
    info: "#17a2b8",
    warning: "#e4aa45",
  };
  @Input() list_screen = [];
  @Input() borderRadius = "";
  per_screen: string[] = [];
  @Input() isShowMenuTemplate = false;
  ngOnInit() {}
  ngAfterContentInit() {
    setTimeout(() => {
      this.renderer.setStyle(this.elementRef.nativeElement, "display", "block");
    });
  }

  isPermission(): boolean {
    return this.list_screen.some((sc: any) => {
      return this.per_screen.includes(sc.key) || sc.not_per;
    });
  }

  @HostListener("click", ["$event"]) onClick(e: any) {
    if (this.disabled || this.loading) {
      e.stopImmediatePropagation();
      e.stopPropagation();
      e.preventDefault();
    } else {
      this.e_click.emit(true);
    }
  }

  ngOnChanges(): void {
    switch (this.action) {
      case "back":
        this.icon = "keyboard_backspace";
        this.class = this.class || "border";
        this.label = "back";
        break;
      case "delete":
        this.icon = "delete";
        this.class = "border border-danger btn-outline-danger ";
        this.label = "delete";
        this.tooltip = this.tooltip ? this.tooltip : "delete";
        break;
      case "cancel":
        this.icon = "cancel";
        this.class = "border border-danger btn-outline-danger ";
        this.label = "cancel";
        this.tooltip = this.tooltip ? this.tooltip : "cancel";
        break;
      case "edit":
        this.icon = "edit";
        this.class = "border border-primary btn-outline-primary";
        this.label = "update";
        this.tooltip = this.tooltip || "update";
        break;
      case "change_staff":
        this.icon = "person";
        this.class = "border border-primary btn-outline-primary";
        this.label = "change_staff";
        this.tooltip = this.tooltip || "change_staff";
        break;
      case "change_status":
        this.icon = "published_with_changes";
        this.class = "border border-primary btn-outline-secondary";
        this.label = "change_status";
        this.tooltip = this.tooltip || "change_status";
        break;
      case "arrow_right":
        this.icon = "arrow_forward";
        this.class = "border border-success btn-outline-success";
        this.label = this.label || "";
        this.tooltip = this.tooltip ? this.tooltip : "detail";
        break;
      case "view":
        this.icon = "visibility";
        this.class = "border border-info btn-outline-info";
        this.label = "view";
        this.tooltip = this.tooltip ? this.tooltip : "detail";
        break;
      case "move":
        this.icon = "open_with";
        this.class = "border-info btn-outline-info";
        this.label = "view";
        this.tooltip = this.tooltip ? this.tooltip : "detail";
        this.colorBtn = "#17a2b8";
        break;
      case "moving":
        this.icon = "open_with";
        this.class = "border-danger btn-outline-danger ";
        this.label = "view";
        this.tooltip = this.tooltip ? this.tooltip : "detail";
        this.colorBtn = "#17a2b8";
        break;
      case "menu":
        this.icon = "menu";
        this.class = "border border-primary btn-outline-primary";
        this.label = "save";
        break;
      case "save":
        this.icon = "save";
        this.class = "border border-success btn-outline-success";
        this.label = "save";
        break;
      case "print":
        this.icon = "print";
        this.class = "border border-success btn-outline-success";
        this.tooltip = this.tooltip ? this.tooltip : "print";
        this.label = "print";
        break;
      case "playlist_add":
        this.icon = "playlist_add";
        this.class = "border-success btn-outline-success";
        this.label = "confirm";
        break;
      case "confirm":
        this.icon = "task_alt";
        this.class = "border border-success btn-outline-success";
        this.label = "confirm";
        this.tooltip = this.tooltip ? this.tooltip : "confirm";
        break;
      case "approve":
        // this.icon = "checklist";
        this.icon = "done";
        this.class = "border border-primary btn-outline-primary";
        this.label = "viewAndApprove";
        break;
      case "list":
        this.icon = "list";
        this.class = "border border-primary btn-outline-primary";
        this.label = "titleList";
        break;
      case "send":
        this.icon = "send";
        this.label = this.label || "send";
        this.color = "primary";
        this.tooltip = this.tooltip ? this.tooltip : "sendMail";
        break;
      case "close":
        this.icon = "clear";
        this.class = this.class || "border";
        this.label = "close";
        break;
      case "reject":
        this.icon = "clear";
        this.class = this.class || "border";
        this.label = "reject";
        this.tooltip = this.tooltip ? this.tooltip : "reject";
        break;
      case "add":
        this.icon = "add";
        this.label = "add";
        this.tooltip = this.tooltip == "null" ? "" : this.tooltip || "add";
        this.class = "border border-success btn-outline-success";
        if (this.type == "mat-fab") this.color = "warn";
        break;
      case "action":
        this.icon = "widgets";
        this.label = "action";
        this.tooltip = this.tooltip == "null" ? "" : this.tooltip || "action";
        this.class = "border border-secondary btn-outline-secondary";
        break;
      case "tax":
        this.icon = "tax";
        this.label = "tax";
        this.color = "warn";
        break;
      default:
        break;
    }
  }

  navigateTo(src: any): void {
    this.router.navigate(
      [src.link],
      !src.id
        ? {}
        : {
            queryParams: {
              id: `${this.globals.crypto.encrypt(src.id + "")}`,
            },
          }
    );
  }
}
