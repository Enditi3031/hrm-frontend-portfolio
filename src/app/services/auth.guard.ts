import { Injectable } from "@angular/core";
import {
    CanActivate,
    ActivatedRouteSnapshot,
    RouterStateSnapshot,
    Router,
} from "@angular/router";
import { Observable } from "rxjs";
import { globals } from "../common-globals";

@Injectable({
    providedIn: "root",
})
export class AuthGuard implements CanActivate {
    constructor(public globals: globals, public router: Router) { }
    canActivate(
        next: ActivatedRouteSnapshot,
        state: RouterStateSnapshot
    ): Observable<boolean> | Promise<boolean> | boolean {
        if (!this.globals?.localStorageUSER?.info?.check()) {
            this.router.navigate(["login"]);
            return false;
        } else {
            this.globals.info = this.globals.localStorageUSER.info.get()
        }
        return true;
    }
}
