import { Subscription } from "rxjs";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router, ActivatedRoute, NavigationEnd } from "@angular/router";
import { routerList } from "./router";
import { globals } from "~/common-globals";
import { glb_sv, eventList, IRouter } from "~/utils/index";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { TranslateService } from "@ngx-translate/core";
import { IUserApplication } from "~/services/api/admin";
import { FormControl } from "@angular/forms";
import { environment } from "src/environments/environment";
import { MatDialog } from "@angular/material/dialog";
import { ChangeMyPasswordDialogComponent } from "./hrm/account/change-my-pass/change-password-dialog.component";

@Component({
  selector: "app-app-core",
  styleUrls: ["./app-core.component.scss"],
  templateUrl: "./app-core.component.html",
})
export class AppCoreComponent implements OnDestroy {
  constructor(
    public globals: globals,
    public router: Router,
    private dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
    private alertActionService: AlertActionService,
    private translate: TranslateService
  ) {
    glb_sv.sessionInfo.user_id = this.info.user_id;
    glb_sv.commonEvent.subscribe((msg) => {
      if (msg.type === eventList.EXPIRE_SESSION) {
        this.alertActionService.warn("warn", msg.data["proc_message"]);
        setTimeout(() => {
          this.router.navigate(["/admin/login"]);
          this.globals.localStorageUSER.logout.submit();
        }, 500);
      }
    });
    this.subs.add(this.change());
    this.subs.add(
      this.router.events.subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.change();
          if (!this.info.screen || this.info.screen.length == 0) {
            this.router.navigate(["/not-permission"]);
          }
        }
      })
    );
  }

  private subs = new Subscription();
  readonly data: IRouter[] = this.detectRouter();
  readonly glb_sv: any = glb_sv;
  public list: Partial<IRouter> = {};
  public item: any = {};
  public opened = true;
  public toggle = 2;
  public list_close = ["/"];
  info: Partial<IUserApplication> = this.globals.info;
  public searchScreen: FormControl = new FormControl("");
  readonly company = environment.company;

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    const overlayContainer = document.querySelector(".cdk-overlay-container");
    if (overlayContainer) {
      overlayContainer.innerHTML = "";
    }
  }

  change = () => {
    this.subs.add(
      this.activatedRoute.url.subscribe(() => {
        this.list =
          this.data?.find(
            (route) =>
              route.link ==
              this.extraLink(
                this.router.url,
                1,
                route.link.startsWith("/") ? "/" : ""
              )
          ) || {};
        this.item =
          this.list.data?.find(
            (route) =>
              route.link ==
              this.extraLink(
                this.router.url,
                2,
                route.link.startsWith("/") ? "/" : ""
              )
          ) || {};
        this.opened = this.list_close.includes(window.location.pathname)
          ? false
          : true;
        this.detectPermissionRoute(this.list, this.item);
      })
    );
  };

  changeToggle = (value = 2) => {
    if (!this.opened) this.toggle = value === 0 ? 2 : 0;
    else if (value > 0) {
      this.toggle -= 1;
    } else {
      this.toggle = 2;
    }
  };

  public extraLink(url: any, level = 1, f?: string) {
    const link =
      level == 1
        ? url.split("/")[1]
        : level == 2
          ? url.split("/")[1] + "/" + url.split("/")[2]
          : "";
    return f + link;
  }

  onSetTranslateApp(item: { value: string; title: string }) {
    this.translate.addLangs([item.value]);
    this.translate.setDefaultLang(item.value);
    const browserLang = this.translate.getBrowserLang();

    const regex = new RegExp(`${item.value}`);
    if (regex.test(browserLang)) {
      this.translate.use(browserLang);
    } else {
      this.translate.use(item.value);
    }

    this.globals.setLanguage(item.value);
  }

  detectPermissionRoute(list: any, item: any): void {
    (window as any).key_screen = item.key || "";
    const screen = this.globals.info.screen;

    if (!screen?.length || !this.data.length) {
      this.globals.localStorageUSER.logout.submit();
      return;
    }

    // console.log("list.key", list.key);
    // console.log("item.key", item.key);
    // console.log("screen", screen);

    const hasAccess = screen.some(
      (p) =>
        p.key_module === list.key &&
        p.list_screen.some((sc) => sc.key_screen === item.key)
    );
    // console.log("hasAccess", hasAccess);

    if (!hasAccess) {
      this.routerAnyList(list.key);
    }
  }

  routerAnyList(keyMain: string): void {
    // console.log("Router other rou ----->");

    const route = this.data.reduce((result: IRouter | null, m) => {
      if (m.key === keyMain) {
        return m.data.find((item) => item.link && !item.group) || result;
      }
      return result || m.data.find((item) => item.link && !item.group);
    }, null);

    if (route?.link) {
      this.router.navigate([route.link]);
    } else {
      this.globals.localStorageUSER.logout.submit();
    }
  }

  detectRouter(): IRouter[] {
    const screen = Array.isArray(this.globals.info.screen)
      ? this.globals.info.screen
      : [];

    if (!screen.length) {
      this.globals.localStorageUSER.logout.submit();
      return [];
    }

    return routerList
      .filter((item) => {
        const module = screen.find((p) => p.key_module === item.key);
        return module && module.list_screen.length && item.data.length;
      })
      .map((item) => {
        const module = screen.find((p) => p.key_module === item.key);
        return {
          ...item,
          data: item.data.filter(
            (sc) =>
              sc.group ||
              module.list_screen.some((s) => s.key_screen === sc.key)
          ),
        };
      });
  }

  // change password
  onChangePassword(): void {
    let dialogRef = this.dialog.open(ChangeMyPasswordDialogComponent, {
      width: "350px",
      data: {
        id: this.info?.user_id || 0,
        user_nm: this.info?.user_nm || "",
      },
    });
    const dialogSubmitSubscription = dialogRef
      .afterClosed()
      .subscribe((result: any) => {
        if (result) {
          dialogRef.close();
        }
        // do something here with the data
        dialogSubmitSubscription.unsubscribe();
      });
  }
  toggleFullScreen(element: any) {
    if (!document.fullscreenElement) {
      element.requestFullscreen().catch((err: any) => {
        console.error(
          `Error attempting to enable full-screen mode: ${err.message}`
        );
      });
    } else {
      document.exitFullscreen();
    }
  }
}
