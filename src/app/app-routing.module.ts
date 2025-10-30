import { NgModule } from "@angular/core";
import { PreloadAllModules, RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "./services/auth.guard";
import { environment } from "src/environments/environment";

const routes: Routes = [
   { path: "login", redirectTo: "admin" },
    {
        path: "admin",
        loadChildren: () => import("./app-login/app-login.module").then((m) => m.AppLoginModule),
    },
    ... (true?
        //environment.domain == environment.domain_dev ||  environment.domain == environment.domain_uat?
        [{
            path: 'development',
            loadChildren: () => import("./app-dev/development.module").then((m) => m.DevelopmentModule),
            canActivate: [AuthGuard],
        }] : []
    )
    ,
    {
        path: "",
        loadChildren: () => import("./app-core/app-core.module").then((m) => m.AppCoreModule),
        canActivate: [AuthGuard],
    }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules,
      scrollPositionRestoration: "enabled",
    }),
  ],
  exports: [RouterModule],
  providers: [AuthGuard],
})
export class AppRoutingModule {
  constructor() {
    console.log(
      environment.domain !== environment.domain_dev &&
        environment.domain !== environment.domain_uat
    );
  }
}
