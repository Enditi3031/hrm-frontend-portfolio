import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

const childRoutes: Routes = [
    { path: "", redirectTo: "customer" },
    {
        path: "customer",
        loadChildren: () => import("./customer/customer.module").then((m) => m.CustomerModule),
    },
];

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule.forChild(childRoutes),
        FormsModule,
        ReactiveFormsModule,
    ],
    declarations: [],
    entryComponents: [],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ObjectModule { }
