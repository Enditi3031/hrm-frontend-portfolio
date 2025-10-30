import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';

import { AppLoginComponent } from './app-login.component';
import { LoginComponent } from './login/login.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ComponentLayoutModule } from '~/component/layout';
import { ComponentInputModule } from '~/component/input';
import { ComponentButtonModule } from '~/component/button';
import { ComponentAlertModule } from '~/component/index';
import { ComponentSelectLanguageModule } from '~/component/component-select';

const materialList = [
    MatCardModule
]


const componentList = [
    ComponentLayoutModule,
    ComponentInputModule,
    ComponentButtonModule,
    ComponentAlertModule,
    ComponentSelectLanguageModule,
]

const appRoutes: Routes = [
    {
        path: '', component: AppLoginComponent,
        children: [
            { path: "", redirectTo: "login" },
            { path: 'login', component: LoginComponent },
            { path: 'forgot-password', component: ForgotPasswordComponent },
        ]
    }
]
@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild(appRoutes),
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        ...materialList,
        ...componentList,
    ],
    declarations: [
        AppLoginComponent,
        LoginComponent,
        ForgotPasswordComponent
    ],
})
export class AppLoginModule { }
